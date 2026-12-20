BEGIN;

CREATE TYPE "Atributo" AS ENUM (
    'fuerza', 'velocidad', 'intelecto', 'voluntad', 'discernimiento', 'presencia'
);

CREATE TABLE "Habilidad" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "atributo" "Atributo" NOT NULL,
    CONSTRAINT "Habilidad_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Habilidad_nombre_key" ON "Habilidad"("nombre");

INSERT INTO "Habilidad" ("id", "nombre", "atributo") VALUES
    ('agilidad', 'Agilidad', 'velocidad'),
    ('armamentoLigero', 'Armamento ligero', 'velocidad'),
    ('armamentoPesado', 'Armamento pesado', 'fuerza'),
    ('atletismo', 'Atletismo', 'fuerza'),
    ('hurto', 'Hurto', 'velocidad'),
    ('sigilo', 'Sigilo', 'velocidad'),
    ('deduccion', 'Deducción', 'intelecto'),
    ('disciplina', 'Disciplina', 'voluntad'),
    ('intimidacion', 'Intimidación', 'voluntad'),
    ('manufactura', 'Manufactura', 'intelecto'),
    ('medicina', 'Medicina', 'intelecto'),
    ('saber', 'Saber', 'intelecto'),
    ('enganio', 'Engaño', 'presencia'),
    ('liderazgo', 'Liderazgo', 'presencia'),
    ('percepcion', 'Percepción', 'discernimiento'),
    ('perspicacia', 'Perspicacia', 'discernimiento'),
    ('persuasion', 'Persuasión', 'presencia'),
    ('supervivencia', 'Supervivencia', 'discernimiento');

CREATE TABLE "HabilidadPersonaje" (
    "personajeId" TEXT NOT NULL,
    "habilidadId" TEXT NOT NULL,
    "puntos" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "HabilidadPersonaje_pkey" PRIMARY KEY ("personajeId", "habilidadId"),
    CONSTRAINT "HabilidadPersonaje_puntos_check" CHECK ("puntos" BETWEEN 0 AND 5),
    CONSTRAINT "HabilidadPersonaje_personajeId_fkey" FOREIGN KEY ("personajeId")
        REFERENCES "Personaje"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HabilidadPersonaje_habilidadId_fkey" FOREIGN KEY ("habilidadId")
        REFERENCES "Habilidad"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

COMMIT;

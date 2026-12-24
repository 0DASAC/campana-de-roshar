BEGIN;

CREATE TYPE "CategoriaObjeto" AS ENUM ('Arma', 'Armadura', 'Fabrial', 'Equipo', 'Moneda', 'Recompensa');

CREATE TYPE "TipoDanio" AS ENUM ('Golpe', 'Laceracion', 'Espiritual', 'Vital');

CREATE TYPE "TipoAlcance" AS ENUM ('CuerpoACuerpo', 'Distancia');

CREATE TYPE "TipoRasgo" AS ENUM ('ADosManos', 'PreparacionRapida', 'Arrojadiza', 'Defensiva', 'Discreta', 'Indirecta', 'Inercia', 'ManoSecundaria', 'Mortifera', 'Peligrosa', 'Presentable', 'Voluminosa', 'Cargada', 'AlcanceCuerpoACuerpo');

CREATE TYPE "CondicionRasgo" AS ENUM ('Siempre', 'SoloConPericia', 'SoloSinPericia');

CREATE TYPE "PosicionHabilidad" AS ENUM ('Superior', 'Inferior');

CREATE TABLE "Objeto" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "categoria" "CategoriaObjeto" NOT NULL,
    "subcategoria" TEXT,
    "imagen" TEXT NOT NULL,
    "descripcion" TEXT,
    "cargasMaximas" INTEGER CHECK ("cargasMaximas" > 0),
    "usosMaximos" INTEGER CHECK ("usosMaximos" > 0),
    "marcos" INTEGER CHECK ("marcos" > 0),
    "ilustradorOriginal" TEXT,
    "derechosOriginales" TEXT,

    CONSTRAINT "Objeto_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Arma" (
    "objetoId" TEXT NOT NULL,
    "habilidad" TEXT NOT NULL,
    "cantidadDados" INTEGER NOT NULL,
    "carasDado" INTEGER NOT NULL,
    "tipoDeDanio" "TipoDanio" NOT NULL,
    "alcance" "TipoAlcance" NOT NULL,
    "alcanceMetros" DOUBLE PRECISION,
    "alcanceMaximoMetros" DOUBLE PRECISION,
    "pericia" TEXT,

    CHECK ("cantidadDados" > 0 AND "carasDado" IN (4, 6, 8, 10, 12, 20)),
    CONSTRAINT "Arma_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Arma_pkey" PRIMARY KEY ("objetoId")
);

CREATE TABLE "Armadura" (
    "objetoId" TEXT NOT NULL,
    "desvio" INTEGER NOT NULL CHECK ("desvio" >= 0),

    CONSTRAINT "Armadura_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Armadura_pkey" PRIMARY KEY ("objetoId")
);

CREATE TABLE "RasgoObjeto" (
    "objetoId" TEXT NOT NULL,
    "tipo" "TipoRasgo" NOT NULL,
    "condicion" "CondicionRasgo" NOT NULL DEFAULT 'Siempre',
    "valor" DOUBLE PRECISION,
    "valorSecundario" DOUBLE PRECISION,
    "valorExperto" DOUBLE PRECISION,
    "orden" INTEGER NOT NULL,

    CONSTRAINT "RasgoObjeto_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "RasgoObjeto_pkey" PRIMARY KEY ("objetoId","tipo")
);

CREATE TABLE "HabilidadObjeto" (
    "objetoId" TEXT NOT NULL,
    "posicion" "PosicionHabilidad" NOT NULL,
    "nombre" TEXT,
    "descripcion" TEXT NOT NULL,
    "orden" INTEGER NOT NULL,

    CONSTRAINT "HabilidadObjeto_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HabilidadObjeto_pkey" PRIMARY KEY ("objetoId","orden")
);

CREATE INDEX "RasgoObjeto_tipo_condicion_idx" ON "RasgoObjeto"("tipo", "condicion");

COMMIT;

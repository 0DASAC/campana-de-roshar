BEGIN;

-- Conserva los personajes existentes, sus identificadores y sus fechas.
ALTER TABLE "Character" RENAME TO "Personaje";
ALTER TABLE "Personaje" RENAME CONSTRAINT "Character_pkey" TO "Personaje_pkey";

ALTER TABLE "Personaje"
    RENAME COLUMN "name" TO "nombre";
ALTER TABLE "Personaje"
    RENAME COLUMN "createdAt" TO "creadoEn";
ALTER TABLE "Personaje"
    RENAME COLUMN "updatedAt" TO "actualizadoEn";

ALTER TABLE "Personaje"
    ADD COLUMN "nombreJugador" TEXT,
    ADD COLUMN "nivel" INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN "ascendencia" TEXT,
    ADD COLUMN "caminos" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    ADD COLUMN "fuerza" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN "velocidad" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN "intelecto" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN "voluntad" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN "discernimiento" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN "presencia" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN "defensaFisica" INTEGER,
    ADD COLUMN "defensaCognitiva" INTEGER,
    ADD COLUMN "defensaEspiritual" INTEGER,
    ADD COLUMN "desvio" INTEGER,
    ADD COLUMN "saludActual" INTEGER,
    ADD COLUMN "saludMaxima" INTEGER,
    ADD COLUMN "concentracionActual" INTEGER,
    ADD COLUMN "concentracionMaxima" INTEGER,
    ADD COLUMN "investiduraActual" INTEGER,
    ADD COLUMN "investiduraMaxima" INTEGER,
    ADD COLUMN "capacidadLevantamientoKg" DOUBLE PRECISION,
    ADD COLUMN "movimientoMetros" DOUBLE PRECISION,
    ADD COLUMN "alcanceSentidosMetros" DOUBLE PRECISION,
    ADD COLUMN "cantidadDadosRecuperacion" INTEGER,
    ADD COLUMN "carasDadoRecuperacion" INTEGER,
    ADD CONSTRAINT "Personaje_levantamiento_check"
        CHECK ("capacidadLevantamientoKg" >= 0 AND "capacidadLevantamientoKg" < 'Infinity'),
    ADD CONSTRAINT "Personaje_movimiento_check"
        CHECK ("movimientoMetros" >= 0 AND "movimientoMetros" < 'Infinity'),
    ADD CONSTRAINT "Personaje_alcance_check"
        CHECK ("alcanceSentidosMetros" >= 0 AND "alcanceSentidosMetros" < 'Infinity'),
    ADD CONSTRAINT "Personaje_recuperacion_check" CHECK (
        ("cantidadDadosRecuperacion" IS NULL AND "carasDadoRecuperacion" IS NULL)
        OR ("cantidadDadosRecuperacion" IS NOT NULL AND "cantidadDadosRecuperacion" > 0
            AND "carasDadoRecuperacion" IS NOT NULL AND "carasDadoRecuperacion" IN (4, 6, 8, 10, 12, 20))
    );

COMMIT;

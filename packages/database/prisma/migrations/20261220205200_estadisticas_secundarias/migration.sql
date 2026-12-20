BEGIN;

CREATE TYPE "UnidadPeso" AS ENUM ('kg', 'lb');
CREATE TYPE "UnidadDistancia" AS ENUM ('m', 'pies');

-- La unidad preferida de cada campo solo afecta a la presentación.
ALTER TABLE "Personaje"
    ADD COLUMN "capacidadLevantamientoKg" DOUBLE PRECISION,
    ADD COLUMN "unidadLevantamiento" "UnidadPeso" NOT NULL DEFAULT 'kg',
    ADD COLUMN "movimientoMetros" DOUBLE PRECISION,
    ADD COLUMN "unidadMovimiento" "UnidadDistancia" NOT NULL DEFAULT 'm',
    ADD COLUMN "alcanceSentidosMetros" DOUBLE PRECISION,
    ADD COLUMN "unidadAlcanceSentidos" "UnidadDistancia" NOT NULL DEFAULT 'm',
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

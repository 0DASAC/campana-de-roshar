BEGIN;

-- Las magnitudes ya están en kg y m. Solo se retiran las preferencias de presentación.
ALTER TABLE "Personaje"
    DROP COLUMN "unidadLevantamiento",
    DROP COLUMN "unidadMovimiento",
    DROP COLUMN "unidadAlcanceSentidos";

DROP TYPE "UnidadPeso";
DROP TYPE "UnidadDistancia";

COMMIT;

BEGIN;
ALTER TYPE "TipoObjeto" RENAME TO "CategoriaObjeto";
-- CreateEnum
CREATE TYPE "TipoDanio" AS ENUM ('Golpe', 'Laceracion', 'Espiritual', 'Vital');

-- CreateEnum
CREATE TYPE "TipoAlcance" AS ENUM ('CuerpoACuerpo', 'Distancia');

-- CreateEnum
CREATE TYPE "TipoRasgo" AS ENUM ('ADosManos', 'PreparacionRapida', 'Arrojadiza', 'Defensiva', 'Discreta', 'Indirecta', 'Inercia', 'ManoSecundaria', 'Mortifera', 'Peligrosa', 'Presentable', 'Voluminosa', 'Cargada', 'AlcanceCuerpoACuerpo');

-- CreateEnum
CREATE TYPE "CondicionRasgo" AS ENUM ('Siempre', 'SoloConPericia', 'SoloSinPericia');

-- CreateEnum
CREATE TYPE "PosicionHabilidad" AS ENUM ('Superior', 'Inferior');

-- CreateTable
CREATE TABLE "RasgoObjeto" (
    "objetoId" TEXT NOT NULL,
    "tipo" "TipoRasgo" NOT NULL,
    "condicion" "CondicionRasgo" NOT NULL DEFAULT 'Siempre',
    "valor" DOUBLE PRECISION,
    "valorSecundario" DOUBLE PRECISION,
    "valorExperto" DOUBLE PRECISION,
    "orden" INTEGER NOT NULL,

    CONSTRAINT "RasgoObjeto_pkey" PRIMARY KEY ("objetoId","tipo")
);

-- CreateTable
CREATE TABLE "HabilidadObjeto" (
    "objetoId" TEXT NOT NULL,
    "posicion" "PosicionHabilidad" NOT NULL,
    "nombre" TEXT,
    "descripcion" TEXT NOT NULL,
    "orden" INTEGER NOT NULL,

    CONSTRAINT "HabilidadObjeto_pkey" PRIMARY KEY ("objetoId","orden")
);

-- CreateIndex
CREATE INDEX "RasgoObjeto_tipo_condicion_idx" ON "RasgoObjeto"("tipo", "condicion");

-- AddForeignKey
ALTER TABLE "RasgoObjeto" ADD CONSTRAINT "RasgoObjeto_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HabilidadObjeto" ADD CONSTRAINT "HabilidadObjeto_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Objeto" RENAME COLUMN "tipo" TO "categoria";
ALTER TABLE "Objeto"
  ADD COLUMN "subcategoria" TEXT,
  ADD COLUMN "cargasMaximas" INTEGER CHECK ("cargasMaximas" > 0),
  ADD COLUMN "usosMaximos" INTEGER CHECK ("usosMaximos" > 0),
  ADD COLUMN "marcos" INTEGER CHECK ("marcos" > 0);
UPDATE "Objeto" SET "subcategoria" = 'Objeto Investido' WHERE "objetoInvestido";
UPDATE "Objeto" SET "subcategoria" = 'Arma' FROM "Arma" WHERE "id" = "objetoId" AND "categoria" = 'Fabrial';
UPDATE "Objeto" SET "subcategoria" = 'Rango ' || "rango" FROM "Recompensa" WHERE "id" = "objetoId";
UPDATE "Objeto" SET "marcos" = m."marcos" FROM "Moneda" m WHERE "id" = m."objetoId";
UPDATE "Objeto" SET "cargasMaximas" = "cargas" FROM "Fabrial" WHERE "id" = "objetoId";
UPDATE "Objeto" SET "cargasMaximas" = "cargas" FROM "Armadura" WHERE "id" = "objetoId";
UPDATE "Objeto" SET "usosMaximos" = 10 WHERE "id" = 'suministros-quirurgicos';

-- En cuerpo a cuerpo la cifra es la extensión adicional, en metros.
ALTER TABLE "Arma" ADD COLUMN "alcanceMetros" DOUBLE PRECISION,
  ADD COLUMN "alcanceMaximoMetros" DOUBLE PRECISION;
UPDATE "Arma" SET
  "alcanceMetros" = replace(substring("alcance" from '[0-9,]+'), ',', '.')::float,
  "alcanceMaximoMetros" = substring("alcance" from '/([0-9]+)')::float;
ALTER TABLE "Arma"
  ALTER COLUMN "alcance" TYPE "TipoAlcance" USING
    (CASE WHEN "alcance" LIKE 'cuerpo a cuerpo%' THEN 'CuerpoACuerpo'
          WHEN "alcance" LIKE 'a distancia%' THEN 'Distancia' END)::"TipoAlcance",
  ALTER COLUMN "tipoDeDanio" TYPE "TipoDanio" USING
    initcap(replace("tipoDeDanio", 'ó', 'o'))::"TipoDanio";

-- Combina el rasgo impreso y su modificación por pericia en una sola fila.
WITH anteriores AS (
  SELECT *, replace(substring("texto" from '[0-9,]+'), ',', '.')::float AS valor
  FROM "ObjetoRasgo"
)
INSERT INTO "RasgoObjeto" ("objetoId", "tipo", "condicion", "valor", "valorSecundario", "valorExperto", "orden")
SELECT "objetoId",
  (CASE WHEN "rasgoId" = 'cuerpo-a-cuerpo' THEN 'AlcanceCuerpoACuerpo'
    ELSE replace(initcap("rasgoId"), '-', '') END)::"TipoRasgo",
  (CASE WHEN bool_and("deExperto") THEN 'SoloConPericia'
        WHEN bool_or("texto" LIKE 'pierde el rasgo %') THEN 'SoloSinPericia'
        ELSE 'Siempre' END)::"CondicionRasgo",
  coalesce(max(valor) FILTER (WHERE NOT "deExperto"), max(valor)),
  max(substring("texto" from '/([0-9]+)')::float),
  CASE WHEN NOT bool_and("deExperto") THEN max(valor) FILTER (WHERE "deExperto") END,
  row_number() OVER (PARTITION BY "objetoId" ORDER BY bool_and("deExperto"),
    coalesce(min("orden") FILTER (WHERE NOT "deExperto"), min("orden"))) - 1
FROM anteriores GROUP BY "objetoId", "rasgoId";

-- Mantiene juntos los párrafos de las reglas sin título.
INSERT INTO "HabilidadObjeto" ("objetoId", "nombre", "descripcion", "posicion", "orden")
SELECT "id", NULL, "reglas", 'Superior', 0 FROM "Objeto"
WHERE "reglas" IS NOT NULL AND "id" NOT IN ('armadura-esquirlada','hoja-esquirlada','hoja-esquirlada-de-lilinum','cuchillo-de-raysio');

INSERT INTO "HabilidadObjeto" ("objetoId", "nombre", "descripcion", "posicion", "orden")
SELECT "id", split_part(linea, '. ', 1), substr(linea, strpos(linea, '. ') + 2),
  CASE WHEN "id" = 'armadura-esquirlada' AND numero > 3 THEN 'Inferior' ELSE 'Superior' END::"PosicionHabilidad",
  numero - 1
FROM "Objeto", unnest(string_to_array("reglas", E'\n')) WITH ORDINALITY AS partes(linea, numero)
WHERE "id" IN ('armadura-esquirlada','hoja-esquirlada','hoja-esquirlada-de-lilinum','cuchillo-de-raysio');

ALTER TABLE "Objeto" DROP COLUMN "reglas", DROP COLUMN "objetoInvestido";
ALTER TABLE "Arma" DROP COLUMN "manosNecesarias", DROP COLUMN "manosConPericia";
ALTER TABLE "Armadura" DROP COLUMN "cargas", ADD CHECK ("desvio" >= 0);
DROP TABLE "ObjetoRasgo", "Rasgo", "Fabrial", "Recompensa", "Moneda";
COMMIT;

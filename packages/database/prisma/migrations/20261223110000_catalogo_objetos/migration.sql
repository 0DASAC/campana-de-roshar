BEGIN;

-- CreateEnum
CREATE TYPE "TipoObjeto" AS ENUM ('Arma', 'Armadura', 'Fabrial', 'Equipo', 'Moneda', 'Recompensa');

-- CreateTable
CREATE TABLE "Objeto" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo" "TipoObjeto" NOT NULL,
    "imagen" TEXT NOT NULL,
    "descripcion" TEXT,
    "reglas" TEXT,
    "objetoInvestido" BOOLEAN NOT NULL DEFAULT false,
    "ilustradorOriginal" TEXT,
    "derechosOriginales" TEXT,

    CONSTRAINT "Objeto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Arma" (
    "objetoId" TEXT NOT NULL,
    "habilidad" TEXT NOT NULL,
    "cantidadDados" INTEGER NOT NULL,
    "carasDado" INTEGER NOT NULL,
    "tipoDeDanio" TEXT NOT NULL,
    "alcance" TEXT NOT NULL,
    "pericia" TEXT,
    "manosNecesarias" INTEGER NOT NULL,
    "manosConPericia" INTEGER NOT NULL,

    CONSTRAINT "Arma_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Armadura" (
    "objetoId" TEXT NOT NULL,
    "desvio" INTEGER NOT NULL,
    "cargas" INTEGER,

    CONSTRAINT "Armadura_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Fabrial" (
    "objetoId" TEXT NOT NULL,
    "cargas" INTEGER NOT NULL,

    CONSTRAINT "Fabrial_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Moneda" (
    "objetoId" TEXT NOT NULL,
    "marcos" INTEGER NOT NULL,
    "soloReverso" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Moneda_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Recompensa" (
    "objetoId" TEXT NOT NULL,
    "rango" INTEGER NOT NULL,

    CONSTRAINT "Recompensa_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Rasgo" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "Rasgo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ObjetoRasgo" (
    "objetoId" TEXT NOT NULL,
    "rasgoId" TEXT NOT NULL,
    "deExperto" BOOLEAN NOT NULL,
    "orden" INTEGER NOT NULL,
    "texto" TEXT NOT NULL,

    CONSTRAINT "ObjetoRasgo_pkey" PRIMARY KEY ("objetoId","deExperto","orden")
);

-- CreateIndex
CREATE UNIQUE INDEX "Rasgo_nombre_key" ON "Rasgo"("nombre");

-- CreateIndex
CREATE INDEX "ObjetoRasgo_rasgoId_deExperto_idx" ON "ObjetoRasgo"("rasgoId", "deExperto");

-- AddForeignKey
ALTER TABLE "Arma" ADD CONSTRAINT "Arma_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Armadura" ADD CONSTRAINT "Armadura_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Fabrial" ADD CONSTRAINT "Fabrial_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Moneda" ADD CONSTRAINT "Moneda_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recompensa" ADD CONSTRAINT "Recompensa_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ObjetoRasgo" ADD CONSTRAINT "ObjetoRasgo_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ObjetoRasgo" ADD CONSTRAINT "ObjetoRasgo_rasgoId_fkey" FOREIGN KEY ("rasgoId") REFERENCES "Rasgo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Arma" ADD CHECK ("manosNecesarias" IN (1, 2) AND "manosConPericia" IN (1, 2)),
    ADD CHECK ("cantidadDados" > 0 AND "carasDado" IN (4, 6, 8, 10, 12, 20));
ALTER TABLE "Armadura" ADD CHECK ("desvio" >= 0 AND "cargas" > 0);
ALTER TABLE "Fabrial" ADD CHECK ("cargas" > 0);
ALTER TABLE "Recompensa" ADD CHECK ("rango" > 0);
ALTER TABLE "Moneda" ADD CHECK ("marcos" > 0);

COMMIT;

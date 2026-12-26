-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "TipoPrincipal" AS ENUM ('camino', 'ordenRadiante');

-- CreateTable
CREATE TABLE "Principal" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo" "TipoPrincipal" NOT NULL,
    "imagen" TEXT NOT NULL,
    "icono" TEXT,

    CONSTRAINT "Principal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Especialidad" (
    "id" TEXT NOT NULL,
    "principalId" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "orden" INTEGER NOT NULL,

    CONSTRAINT "Especialidad_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Talento" (
    "id" TEXT NOT NULL,
    "principalId" TEXT NOT NULL,
    "especialidadId" TEXT,
    "nombre" TEXT NOT NULL,
    "texto" TEXT NOT NULL,
    "tipoAccion" TEXT NOT NULL,
    "prerrequisito" TEXT,
    "columna" INTEGER,
    "fila" INTEGER,

    CONSTRAINT "Talento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Conexion" (
    "principalId" TEXT NOT NULL,
    "talentoAId" TEXT NOT NULL,
    "talentoBId" TEXT NOT NULL,

    CONSTRAINT "Conexion_pkey" PRIMARY KEY ("talentoAId","talentoBId")
);

-- CreateIndex
CREATE UNIQUE INDEX "Especialidad_id_principalId_key" ON "Especialidad"("id", "principalId");

-- CreateIndex
CREATE UNIQUE INDEX "Especialidad_principalId_orden_key" ON "Especialidad"("principalId", "orden");

-- CreateIndex
CREATE UNIQUE INDEX "Talento_id_principalId_key" ON "Talento"("id", "principalId");

-- CreateIndex
CREATE INDEX "Conexion_talentoBId_idx" ON "Conexion"("talentoBId");

-- AddForeignKey
ALTER TABLE "Especialidad" ADD CONSTRAINT "Especialidad_principalId_fkey" FOREIGN KEY ("principalId") REFERENCES "Principal"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Talento" ADD CONSTRAINT "Talento_principalId_fkey" FOREIGN KEY ("principalId") REFERENCES "Principal"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Talento" ADD CONSTRAINT "Talento_especialidadId_principalId_fkey" FOREIGN KEY ("especialidadId", "principalId") REFERENCES "Especialidad"("id", "principalId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Conexion" ADD CONSTRAINT "Conexion_talentoAId_principalId_fkey" FOREIGN KEY ("talentoAId", "principalId") REFERENCES "Talento"("id", "principalId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Conexion" ADD CONSTRAINT "Conexion_talentoBId_principalId_fkey" FOREIGN KEY ("talentoBId", "principalId") REFERENCES "Talento"("id", "principalId") ON DELETE CASCADE ON UPDATE CASCADE;


CREATE UNIQUE INDEX "Talento_principal_unico" ON "Talento" ("principalId") WHERE "especialidadId" IS NULL;
ALTER TABLE "Talento" ADD CONSTRAINT "Talento_posicion_valida" CHECK (("especialidadId" IS NULL AND "fila" IS NULL AND "columna" IS NULL) OR ("especialidadId" IS NOT NULL AND "fila" IS NOT NULL AND "columna" IS NOT NULL));
ALTER TABLE "Conexion" ADD CONSTRAINT "Conexion_ordenada" CHECK ("talentoAId" < "talentoBId");

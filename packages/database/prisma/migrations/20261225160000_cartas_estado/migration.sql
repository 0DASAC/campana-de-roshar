CREATE TYPE "TipoCartaEstado" AS ENUM ('ventaja', 'desventaja');
CREATE TABLE "CartaEstado" (
  "id" TEXT NOT NULL,
  "nombre" TEXT NOT NULL,
  "tipo" "TipoCartaEstado" NOT NULL,
  "texto" TEXT NOT NULL,
  CONSTRAINT "CartaEstado_pkey" PRIMARY KEY ("id")
);

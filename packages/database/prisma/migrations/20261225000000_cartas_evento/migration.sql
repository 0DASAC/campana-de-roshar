CREATE TYPE "TipoCartaEvento" AS ENUM ('complicacion', 'oportunidad');
CREATE TABLE "CartaEvento" (
    "id" TEXT NOT NULL,
    "tipo" "TipoCartaEvento" NOT NULL,
    "titulo" TEXT NOT NULL,
    "textoCombate" TEXT NOT NULL,
    "textoConversacion" TEXT NOT NULL,
    "textoEmpresa" TEXT NOT NULL,
    CONSTRAINT "CartaEvento_pkey" PRIMARY KEY ("id")
);

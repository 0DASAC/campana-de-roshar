-- AlterTable
ALTER TABLE "Personaje" ADD COLUMN     "usuarioId" TEXT;

-- CreateIndex
CREATE INDEX "Personaje_usuarioId_idx" ON "Personaje"("usuarioId");

-- AddForeignKey
ALTER TABLE "Personaje" ADD CONSTRAINT "Personaje_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

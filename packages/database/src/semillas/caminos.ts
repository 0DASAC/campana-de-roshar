// Importa los caminos y transforma los puntos intermedios en conexiones entre talentos.
import { readFileSync } from 'node:fs';
import type { PrismaClient } from '../generated/prisma/client';

type Entrada = { id: string; titulo: string; texto: string; tipoAccion: string; prerrequisito: string | null; fila?: number };
type EspecialidadJson = { id: string; nombre: string; subramas: Record<string, Entrada[]> };
type CaminoJson = { id: string; nombre: string; habilidadInicial: Entrada; especialidades: EspecialidadJson[]; puntosDeUnion: { id: string }[]; conexiones: [string, string][] };
const datos = JSON.parse(readFileSync(new URL('../../prisma/semillas/caminos.json', import.meta.url), 'utf8')) as { caminos: CaminoJson[] };
export async function cargarCaminos(cliente: PrismaClient): Promise<void> {
  await cliente.$transaction(async tx => {
    for (const camino of datos.caminos) {
      const principal = { id: camino.id, nombre: camino.nombre, tipo: 'camino' as const, imagen: `/caminos/${camino.id}.png`, icono: `/caminos/iconos/${camino.id}.svg` };
      await tx.principal.upsert({ where: { id: camino.id }, create: principal, update: principal });
      const talentos = new Set<string>();
      async function guardar(entrada: Entrada, especialidadId: string | null, columna: number | null) {
        talentos.add(entrada.id);
        const valor = { principalId: camino.id, especialidadId, nombre: entrada.titulo, texto: entrada.texto, tipoAccion: entrada.tipoAccion, prerrequisito: entrada.prerrequisito, fila: entrada.fila ?? null, columna };
        await tx.talento.upsert({ where: { id: entrada.id }, create: { id: entrada.id, ...valor }, update: valor });
      }
      await guardar(camino.habilidadInicial, null, null);
      for (const [orden, especialidad] of camino.especialidades.entries()) {
        const valor = { principalId: camino.id, nombre: especialidad.nombre, orden };
        await tx.especialidad.upsert({ where: { id: especialidad.id }, create: { id: especialidad.id, ...valor }, update: valor });
        for (const [columna, entradas] of Object.entries(especialidad.subramas)) for (const entrada of entradas) await guardar(entrada, especialidad.id, columna === 'izquierda' ? 1 : 2);
      }
      const vecinos = new Map<string, string[]>();
      for (const [a, b] of camino.conexiones) { vecinos.set(a, [...vecinos.get(a) ?? [], b]); vecinos.set(b, [...vecinos.get(b) ?? [], a]); }
      const conexiones = new Map<string, { principalId: string; talentoAId: string; talentoBId: string }>();
      for (const origen of talentos) {
        const pendientes = [...vecinos.get(origen) ?? []]; const vistos = new Set([origen]);
        while (pendientes.length) {
          const actual = pendientes.pop()!; if (vistos.has(actual)) continue; vistos.add(actual);
          if (talentos.has(actual)) { const talentoAId = origen < actual ? origen : actual; const talentoBId = origen < actual ? actual : origen; conexiones.set(`${talentoAId}|${talentoBId}`, { principalId: camino.id, talentoAId, talentoBId }); }
          else pendientes.push(...vecinos.get(actual) ?? []);
        }
      }
      await tx.conexion.deleteMany({ where: { principalId: camino.id } });
      await tx.conexion.createMany({ data: [...conexiones.values()] });
    }
  });
}

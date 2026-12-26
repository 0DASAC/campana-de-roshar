// Organiza los talentos por posición y dibuja sus conexiones dentro de la especialidad.
import { useLayoutEffect, useRef, useState } from 'react';
import estilos from './arbolTalentos.module.css';
export type Conexion = { talentoAId: string; talentoBId: string };
export type Talento = { id: string; nombre: string; texto: string; tipoAccion: string; prerrequisito: string | null; especialidadId: string | null; fila: number | null; columna: number | null; conexionesA: Conexion[]; conexionesB: Conexion[] };
const simbolos: Record<string, string> = { '1 acción': '▶', '2 acciones': '▶▶', '3 acciones': '▶▶▶', 'Acción gratuita': '▷', 'Reacción': '↩', 'Activación especial': '★', 'Siempre activo': '∞' };
export function TarjetaTalento({ talento, principal = false }: { talento: Talento; principal?: boolean }) {
  return <article className={`${estilos.talento} ${principal ? estilos.principal : ''}`} data-talento={talento.id}>
    <h3><span aria-label={talento.tipoAccion}>{simbolos[talento.tipoAccion] ?? talento.tipoAccion}</span> {talento.nombre}</h3>
    {talento.prerrequisito && <p className={estilos.prerrequisito}>Prerrequisito: {talento.prerrequisito}</p>}
    <p>{talento.texto}</p>
  </article>;
}
type Linea = { id: string; trazado: string };

function trazarConexion(a: DOMRect, b: DOMRect, base: DOMRect, saltaFilas: boolean) {
  const x1 = a.left + a.width / 2 - base.left;
  const x2 = b.left + b.width / 2 - base.left;
  const y1 = a.top + a.height / 2 - base.top;
  const y2 = b.top + b.height / 2 - base.top;
  const inicio = `M ${x1} ${y1}`;
  if (a.top === b.top) return `M ${x1} ${Math.min(y1, y2)} H ${x2}`;
  if (x1 === x2 && !saltaFilas) return `${inicio} V ${y2}`;

  // Rodeamos los talentos intermedios por el margen exterior o el pasillo central.
  const lateral = x1 < base.width / 2 ? -8 : base.width + 8;
  const paso = x1 === x2 ? lateral : base.width / 2;
  return `${inicio} H ${paso} V ${y2} H ${x2}`;
}

export function GrafoEspecialidad({ nombre, id, talentos }: { nombre: string; id: string; talentos: Talento[] }) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [lineas, cambiarLineas] = useState<Linea[]>([]);
  useLayoutEffect(() => {
    const elemento = contenedor.current;
    if (!elemento) return;
    const actualizar = () => {
      const base = elemento.getBoundingClientRect();
      const nodos = new Map(Array.from(elemento.querySelectorAll<HTMLElement>('[data-talento]')).map(nodo => [nodo.dataset.talento, nodo.getBoundingClientRect()]));
      const filas = new Map(talentos.map(t => [t.id, t.fila ?? 1]));
      const vistas = new Set<string>();
      const resultado: Linea[] = [];
      for (const talento of talentos) for (const conexion of [...talento.conexionesA, ...talento.conexionesB]) {
        const id = `${conexion.talentoAId}|${conexion.talentoBId}`;
        const a = nodos.get(conexion.talentoAId); const b = nodos.get(conexion.talentoBId);
        if (!a || !b || vistas.has(id)) continue;
        vistas.add(id);
        const salto = Math.abs((filas.get(conexion.talentoAId) ?? 1) - (filas.get(conexion.talentoBId) ?? 1));
        resultado.push({ id, trazado: trazarConexion(a, b, base, salto > 1) });
      }
      cambiarLineas(resultado);
    };
    const observador = new ResizeObserver(actualizar); observador.observe(elemento);
    elemento.querySelectorAll('[data-talento]').forEach(nodo => observador.observe(nodo));
    actualizar(); return () => observador.disconnect();
  }, [talentos]);
  return <section className={estilos.especialidad}><h2 data-especialidad={id}>{nombre}</h2><div className={estilos.grafo} ref={contenedor}>
    <svg className={estilos.lineas} aria-hidden="true">{lineas.map(l => <path key={l.id} d={l.trazado} />)}</svg>
    {talentos.map(t => <div key={t.id} className={estilos.celda} style={{ gridColumn: t.columna ?? 1, gridRow: t.fila ?? 1 }}><TarjetaTalento talento={t} /><span className={estilos.soloLectura}>Conectado con: {[...t.conexionesA, ...t.conexionesB].map(c => talentos.find(o => o.id === (c.talentoAId === t.id ? c.talentoBId : c.talentoAId))?.nombre).filter(Boolean).join(', ') || 'ningún talento de esta especialidad'}</span></div>)}
  </div></section>;
}

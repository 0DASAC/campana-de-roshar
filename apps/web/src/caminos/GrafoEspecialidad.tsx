// Organiza los talentos por posición y dibuja sus conexiones dentro de la especialidad.
import { useLayoutEffect, useRef, useState } from 'react';
import estilos from './caminos.module.css';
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
export function GrafoEspecialidad({ nombre, talentos }: { nombre: string; talentos: Talento[] }) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [lineas, cambiarLineas] = useState<{ id: string; x1: number; y1: number; x2: number; y2: number }[]>([]);
  useLayoutEffect(() => {
    const elemento = contenedor.current;
    if (!elemento) return;
    const actualizar = () => {
      const base = elemento.getBoundingClientRect();
      const nodos = new Map(Array.from(elemento.querySelectorAll<HTMLElement>('[data-talento]')).map(nodo => [nodo.dataset.talento, nodo.getBoundingClientRect()]));
      const vistas = new Set<string>();
      const resultado: { id: string; x1: number; y1: number; x2: number; y2: number }[] = [];
      for (const talento of talentos) for (const conexion of [...talento.conexionesA, ...talento.conexionesB]) {
        const id = `${conexion.talentoAId}|${conexion.talentoBId}`;
        const a = nodos.get(conexion.talentoAId); const b = nodos.get(conexion.talentoBId);
        if (!a || !b || vistas.has(id)) continue;
        vistas.add(id);
        resultado.push({ id, x1: a.left + a.width / 2 - base.left, y1: a.top + a.height / 2 - base.top, x2: b.left + b.width / 2 - base.left, y2: b.top + b.height / 2 - base.top });
      }
      cambiarLineas(resultado);
    };
    const observador = new ResizeObserver(actualizar); observador.observe(elemento);
    elemento.querySelectorAll('[data-talento]').forEach(nodo => observador.observe(nodo));
    actualizar(); return () => observador.disconnect();
  }, [talentos]);
  return <section className={estilos.especialidad}><h2>{nombre}</h2><div className={estilos.grafo} ref={contenedor}>
    <svg className={estilos.lineas} aria-hidden="true">{lineas.map(l => <line key={l.id} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />)}</svg>
    {talentos.map(t => <div key={t.id} className={estilos.celda} style={{ gridColumn: t.columna ?? 1, gridRow: t.fila ?? 1 }}><TarjetaTalento talento={t} /><span className={estilos.soloLectura}>Conectado con: {[...t.conexionesA, ...t.conexionesB].map(c => talentos.find(o => o.id === (c.talentoAId === t.id ? c.talentoBId : c.talentoAId))?.nombre).filter(Boolean).join(', ') || 'ningún talento de esta especialidad'}</span></div>)}
  </div></section>;
}

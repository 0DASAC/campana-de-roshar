// Une el talento inicial con las especialidades de caminos y órdenes radiantes.
import { useLayoutEffect, useRef, useState } from 'react';
import type { Talento } from './GrafoEspecialidad';
import estilos from './arbolTalentos.module.css';
type ArbolTalentos = { talentos: Talento[]; especialidades: { id: string; nombre: string }[] };

export function ConexionesIniciales({ principal: arbol }: { principal: ArbolTalentos }) {
  const referencia = useRef<SVGSVGElement>(null);
  const [trazos, cambiarTrazos] = useState<string[]>([]);
  useLayoutEffect(() => {
    const svg = referencia.current;
    const contenedor = svg?.parentElement;
    if (!svg || !contenedor) return;
    const actualizar = () => {
      const base = contenedor.getBoundingClientRect();
      const principales = arbol.talentos.filter(t => !t.especialidadId);
      const rect = (selector: string, id: string) => Array.from(contenedor.querySelectorAll<HTMLElement>(selector))
        .find(nodo => nodo.dataset.talento === id || nodo.dataset.especialidad === id)?.getBoundingClientRect();
      const primeraCabecera = contenedor.querySelector('[data-especialidad]');
      if (!primeraCabecera) return;
      const primeraFila = primeraCabecera.getBoundingClientRect().top - base.top;
      const resultado: string[] = [];
      for (const especialidad of arbol.especialidades) {
        const cabecera = rect('[data-especialidad]', especialidad.id);
        if (!cabecera) continue;
        const x = cabecera.left + cabecera.width / 2 - base.left;
        const arriba = cabecera.top - base.top;
        const abajo = cabecera.bottom - base.top;
        for (const principal of principales) {
          const conexiones = [...principal.conexionesA, ...principal.conexionesB];
          const iniciales = arbol.talentos.filter(t => t.especialidadId === especialidad.id &&
            conexiones.some(c => (c.talentoAId === principal.id && c.talentoBId === t.id) || (c.talentoBId === principal.id && c.talentoAId === t.id)));
          if (!iniciales.length) continue;
          const origen = rect('[data-talento]', principal.id);
          if (!origen) continue;
          const ox = origen.left + origen.width / 2 - base.left;
          const oy = origen.bottom - base.top;
          const medio = (oy + primeraFila) / 2;
          // En pantallas estrechas, rodea las especialidades de las filas anteriores.
          const desvio = arriba > primeraFila ? ` H -8 V ${arriba - (primeraFila - oy) / 2}` : '';
          resultado.push(`M ${ox} ${oy} V ${medio}${desvio} H ${x} V ${arriba}`);
          for (const inicial of iniciales) {
            const destino = rect('[data-talento]', inicial.id);
            if (!destino) continue;
            const dx = destino.left + destino.width / 2 - base.left;
            const dy = destino.top - base.top;
            const intermedio = (abajo + dy) / 2;
            resultado.push(`M ${x} ${abajo} V ${intermedio} H ${dx} V ${dy}`);
          }
        }
      }
      cambiarTrazos(resultado);
    };
    const observador = new ResizeObserver(actualizar);
    observador.observe(contenedor);
    contenedor.querySelectorAll('[data-talento], [data-especialidad]').forEach(nodo => observador.observe(nodo));
    actualizar();
    return () => observador.disconnect();
  }, [arbol]);
  return <svg ref={referencia} className={estilos.lineas} aria-hidden="true">{trazos.map((trazo, indice) => <path key={indice} d={trazo} />)}</svg>;
}

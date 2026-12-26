// Muestra el banner y los talentos de un camino con sus conexiones.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Aviso, CabeceraPagina } from '../componentes/Controles';
import { rutaCaminos } from '../rutas/rutas';
import estilos from './caminos.module.css';
import { GrafoEspecialidad, TarjetaTalento, type Talento } from './GrafoEspecialidad';
type Camino = { id: string; nombre: string; imagen: string; especialidades: { id: string; nombre: string }[]; talentos: Talento[] };

function ConexionesIniciales({ camino }: { camino: Camino }) {
  const referencia = useRef<SVGSVGElement>(null);
  const [trazos, cambiarTrazos] = useState<string[]>([]);
  useLayoutEffect(() => {
    const svg = referencia.current;
    const contenedor = svg?.parentElement;
    if (!svg || !contenedor) return;
    const actualizar = () => {
      const base = contenedor.getBoundingClientRect();
      const principales = camino.talentos.filter(t => !t.especialidadId);
      const rect = (selector: string, id: string) => Array.from(contenedor.querySelectorAll<HTMLElement>(selector))
        .find(nodo => nodo.dataset.talento === id || nodo.dataset.especialidad === id)?.getBoundingClientRect();
      const primeraCabecera = contenedor.querySelector('[data-especialidad]');
      if (!primeraCabecera) return;
      const primeraFila = primeraCabecera.getBoundingClientRect().top - base.top;
      const resultado: string[] = [];
      for (const especialidad of camino.especialidades) {
        const cabecera = rect('[data-especialidad]', especialidad.id);
        if (!cabecera) continue;
        const x = cabecera.left + cabecera.width / 2 - base.left;
        const arriba = cabecera.top - base.top;
        const abajo = cabecera.bottom - base.top;
        for (const principal of principales) {
          const conexiones = [...principal.conexionesA, ...principal.conexionesB];
          const iniciales = camino.talentos.filter(t => t.especialidadId === especialidad.id &&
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
  }, [camino]);
  return <svg ref={referencia} className={estilos.lineas} aria-hidden="true">{trazos.map((trazo, indice) => <path key={indice} d={trazo} />)}</svg>;
}

export function VistaDetalleCamino() {
  const { id } = useParams();
  const [caminos, cambiar] = useState<Camino[] | null>(null);
  const [error, cambiarError] = useState(false);
  useEffect(() => { const control = new AbortController(); fetch('/api/caminos', { signal: control.signal }).then(r => { if (!r.ok) throw new Error(); return r.json() as Promise<Camino[]>; }).then(cambiar).catch(() => { if (!control.signal.aborted) cambiarError(true); }); return () => control.abort(); }, []);
  const camino = caminos?.find(c => c.id === id);
  useEffect(() => {
    if (!camino) return;
    const anterior = document.body.style.getPropertyValue('--imagen-banner');
    document.body.style.setProperty('--imagen-banner', `url(${JSON.stringify(camino.imagen)})`);
    return () => {
      if (anterior) document.body.style.setProperty('--imagen-banner', anterior);
      else document.body.style.removeProperty('--imagen-banner');
    };
  }, [camino]);
  return <>
    <CabeceraPagina antetitulo="Caminos heroicos" acciones={
      <Link className={estilos.volver} to={rutaCaminos}>Volver a caminos</Link>
    }>
      <h1>{camino?.nombre ?? 'Camino heroico'}</h1>
    </CabeceraPagina>
    {error ? <Aviso error>No se pudo cargar el camino.</Aviso> :
      !caminos ? <Aviso>Cargando camino…</Aviso> :
      !camino ? <Aviso>No se encontró el camino.</Aviso> :
      <div className={estilos.camino}>
        <ConexionesIniciales camino={camino} />
        {camino.talentos.filter(t => !t.especialidadId).map(t =>
          <TarjetaTalento key={t.id} talento={t} principal />)}
        <div className={estilos.especialidades}>
          {camino.especialidades.map(e => <GrafoEspecialidad key={e.id} id={e.id} nombre={e.nombre}
            talentos={camino.talentos.filter(t => t.especialidadId === e.id)} />)}
        </div>
      </div>}
  </>;
}

import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { nuevoPersonaje, type ResumenPersonaje } from '@roshar/contracts';
import { Icono } from '../Icono';
import { crear, eliminar, listar, mensajeError } from './api';

const enlace = (id: string) => '?personaje=' + encodeURIComponent(id);

function Dialogo({ personaje, cerrar, alEliminar }: {
  personaje: ResumenPersonaje | null;
  cerrar: () => void;
  alEliminar: (id: string) => void;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [ocupado, ocupar] = useState(false);
  const [error, cambiarError] = useState('');
  useEffect(() => {
    const elemento = dialogo.current!;
    elemento.showModal();
    return () => elemento.close();
  }, []);

  async function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (ocupado) return;
    const nombre = new FormData(evento.currentTarget).get('nombre');
    ocupar(true);
    try {
      if (personaje) {
        await eliminar(personaje.id);
        alEliminar(personaje.id);
      } else {
        const datos = nuevoPersonaje.safeParse({ nombre });
        if (!datos.success) throw new Error('Escribe el nombre del personaje.');
        const nuevo = await crear(datos.data.nombre);
        window.location.assign(enlace(nuevo.id));
      }
    } catch (fallo) {
      cambiarError(mensajeError(fallo));
      ocupar(false);
    }
  }

  return <dialog ref={dialogo} aria-labelledby="titulo-dialogo"
    onCancel={evento => { evento.preventDefault(); if (!ocupado) cerrar(); }}>
    <form onSubmit={enviar}>
      <h2 id="titulo-dialogo">{personaje ? 'Eliminar personaje' : 'Nuevo personaje'}</h2>
      {personaje
        ? <p>Se eliminarán la ficha de <strong>{personaje.nombre}</strong> y sus puntos de habilidad. Esta acción no se puede deshacer.</p>
        : <label>Nombre del personaje<input name="nombre" required maxLength={120} autoFocus placeholder="Escribe un nombre" /></label>}
      {error && <p role="alert">{error}</p>}
      <div className="acciones">
        <button className="secundario" type="button" onClick={cerrar} disabled={ocupado}>Cancelar</button>
        <button className={personaje ? 'peligro' : ''} disabled={ocupado}>
          {ocupado ? 'Procesando…' : personaje ? 'Eliminar' : 'Crear personaje'}
        </button>
      </div>
    </form>
  </dialog>;
}

export function TablaPersonajes() {
  const [personajes, cambiarPersonajes] = useState<ResumenPersonaje[]>([]);
  const [estado, cambiarEstado] = useState('Cargando personajes…');
  const [dialogo, mostrarDialogo] = useState<ResumenPersonaje | 'nuevo' | null>(null);

  useEffect(() => {
    let vigente = true;
    listar().then(datos => {
      if (vigente) {
        cambiarPersonajes(datos);
        cambiarEstado('');
      }
    }).catch(error => { if (vigente) cambiarEstado(mensajeError(error)); });
    return () => { vigente = false; };
  }, []);

  return <>
    <div className="portada">
      <div>
        <div className="antetitulo">El Archivo de las Tormentas</div>
        <h1>Personajes</h1>
      </div>
      <button onClick={() => mostrarDialogo('nuevo')}><Icono nombre="sumar" />Nuevo personaje</button>
    </div>
    <div className="panel registro">
      {estado ? <div className="aviso" role="status">{estado}
        {!estado.startsWith('Cargando') && <a href="./">Reintentar</a>}
      </div> : <table aria-label="Personajes de la campaña">
        <thead><tr><th>Personaje</th><th>Jugador</th><th>Ascendencia</th><th>Nivel</th><th>Acciones</th></tr></thead>
        <tbody>
          {personajes.map(personaje => <tr key={personaje.id}>
            <td><a className="nombre" href={enlace(personaje.id)}>
              <span className="sello"><Icono nombre="persona" tamano={21} /></span>
              {personaje.nombre}
            </a></td>
            <td>{personaje.nombreJugador || '—'}</td>
            <td>{personaje.ascendencia || '—'}</td>
            <td>{personaje.nivel}</td>
            <td><div className="acciones">
              <a className="abrir" href={enlace(personaje.id)} aria-label={'Ver ficha de ' + personaje.nombre}>
                <span>Ver ficha</span><Icono nombre="abrir" tamano={16} />
              </a>
              <button className="borrar" onClick={() => mostrarDialogo(personaje)}
                aria-label={'Eliminar a ' + personaje.nombre}><Icono nombre="borrar" /></button>
            </div></td>
          </tr>)}
          {!personajes.length && <tr><td colSpan={5}>
            <div className="vacio">
              <img src="/bitacora.svg" alt="" />
              <h2>Aún no hay personajes</h2>
              <p>Crea tu primer personaje para comenzar la campaña.</p>
            </div>
          </td></tr>}
        </tbody>
      </table>}
    </div>
    {dialogo && <Dialogo personaje={dialogo === 'nuevo' ? null : dialogo}
      cerrar={() => mostrarDialogo(null)}
      alEliminar={id => {
        cambiarPersonajes(lista => lista.filter(p => p.id !== id));
        mostrarDialogo(null);
      }} />}
  </>;
}

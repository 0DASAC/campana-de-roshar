import { useEffect, useState, type SubmitEvent } from 'react';
import { edicionPersonaje, type Atributo, type FichaPersonaje } from '@roshar/contracts';
import { Icono } from '../Icono';
import { cargar, guardar, mensajeError } from './api';

const grupos = [
  { nombre: 'Físico', icono: 'fisico', atributos: ['fuerza', 'velocidad'], recurso: 'saludActual', etiqueta: 'Salud' },
  { nombre: 'Cognitivo', icono: 'cognitivo', atributos: ['intelecto', 'voluntad'], recurso: 'concentracionActual', etiqueta: 'Concentración' },
  { nombre: 'Espiritual', icono: 'espiritual', atributos: ['discernimiento', 'presencia'], recurso: 'investiduraActual', etiqueta: 'Investidura' },
] as const;

const abreviaturas: Record<Atributo, string> = {
  fuerza: 'FUE', velocidad: 'VEL', intelecto: 'INT', voluntad: 'VOL', discernimiento: 'DIS', presencia: 'PRE',
};

type Habilidad = FichaPersonaje['habilidades'][number];

function Puntos({ habilidad, editar, cambiar }: {
  habilidad: Habilidad; editar: boolean; cambiar: (valor: number) => void;
}) {
  return <span className="puntos" role="group" aria-label={habilidad.puntos + ' de 5 puntos'}>
    {[1, 2, 3, 4, 5].map(numero => {
      const marcado = numero <= habilidad.puntos;
      const valor = numero === habilidad.puntos ? numero - 1 : numero;
      return editar
        ? <button key={numero} type="button" aria-pressed={marcado}
            aria-label={habilidad.nombre + ', asignar ' + valor + (valor === 1 ? ' punto' : ' puntos')}
            onClick={() => cambiar(valor)} />
        : <span key={numero} className={marcado ? 'lleno' : ''} />;
    })}
  </span>;
}

function Ficha({ inicial }: { inicial: FichaPersonaje }) {
  const [original, confirmar] = useState(inicial);
  const [ficha, modificar] = useState(inicial);
  const [edicion, editar] = useState(false);
  const [guardando, bloquear] = useState(false);
  const [error, cambiarError] = useState('');

  async function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!edicion || guardando) return;
    const campos = new FormData(evento.currentTarget);
    const texto = (clave: string) => String(campos.get(clave) ?? '').trim();
    const datos = edicionPersonaje.safeParse({
      ...ficha,
      nombre: texto('nombre'),
      nombreJugador: texto('nombreJugador') || null,
      nivel: Number(texto('nivel')),
      ascendencia: texto('ascendencia') || null,
      caminos: texto('caminos').split(',').map(c => c.trim()).filter(Boolean),
      ...Object.fromEntries(grupos.map(({ recurso }) => [recurso, texto(recurso) ? Number(texto(recurso)) : null])),
    });
    if (!datos.success) {
      cambiarError('Revisa el nombre, el nivel y los valores numéricos. Cada camino admite hasta 120 caracteres.');
      return;
    }
    bloquear(true);
    try {
      await guardar(ficha.id, datos.data);
      const actualizada = { ...ficha, ...datos.data, habilidades: ficha.habilidades };
      confirmar(actualizada);
      modificar(actualizada);
      editar(false);
      cambiarError('');
    } catch (fallo) {
      cambiarError(mensajeError(fallo));
    } finally {
      bloquear(false);
    }
  }

  function asignar(id: string, puntos: number) {
    modificar({ ...ficha, habilidades: ficha.habilidades.map(h => h.id === id ? { ...h, puntos } : h) });
  }

  return <form onSubmit={enviar}>
    <fieldset disabled={guardando}>
      <div className="portada cabecera">
        <div>
          <div className="antetitulo">Hoja de personaje</div>
          {edicion
            ? <label>Nombre del personaje<input required name="nombre" maxLength={120} defaultValue={ficha.nombre} /></label>
            : <h1>{ficha.nombre}</h1>}
        </div>
        <div className="acciones">
          {edicion ? <>
            <button type="button" className="secundario" onClick={() => {
              modificar(original);
              cambiarError('');
              editar(false);
            }}>Cancelar</button>
            <button type="submit"><Icono nombre="guardar" />{guardando ? 'Guardando…' : 'Guardar'}</button>
          </> : <button type="button" onClick={() => editar(true)}><Icono nombre="editar" />Editar ficha</button>}
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="panel identidad">
        <label>Nivel{edicion ? <input required name="nivel" type="number" min={1} defaultValue={ficha.nivel} /> : <strong>{ficha.nivel}</strong>}</label>
        <label>Jugador{edicion ? <input name="nombreJugador" maxLength={120} defaultValue={ficha.nombreJugador ?? ''} /> : <strong>{ficha.nombreJugador || '—'}</strong>}</label>
        <label>Ascendencia{edicion ? <input name="ascendencia" maxLength={120} defaultValue={ficha.ascendencia ?? ''} /> : <strong>{ficha.ascendencia || '—'}</strong>}</label>
        <label>Caminos{edicion ? <input name="caminos" placeholder="Separados por comas" defaultValue={ficha.caminos.join(', ')} /> : <strong>{ficha.caminos.join(', ') || '—'}</strong>}</label>
      </div>
      <div className="grupos">
        {grupos.map(({ nombre, icono, atributos, recurso, etiqueta }) => (
          <section key={nombre} className={'panel grupo ' + icono}>
            <h2><Icono nombre={icono} tamano={23} />{nombre}</h2>
            <div className="atributos">
              {atributos.map(atributo => <label key={atributo}>{atributo}
                {edicion ? <input required type="number" defaultValue={ficha[atributo]}
                  onChange={e => modificar({ ...ficha, [atributo]: Number(e.target.value) })} />
                  : <strong>{ficha[atributo]}</strong>}
              </label>)}
            </div>
            <label className="recurso">{etiqueta} actual
              {edicion ? <input name={recurso} type="number" defaultValue={ficha[recurso] ?? ''} /> : <strong>{ficha[recurso] ?? '—'}</strong>}
            </label>
            <ul>
              {ficha.habilidades.filter(h => atributos.some(a => a === h.atributo)).map(h => {
                const base = ficha[h.atributo];
                const total = base + h.puntos;
                return <li key={h.id}>
                  <strong title={base + ' de ' + h.atributo + ' + ' + h.puntos + ' puntos'}>{total >= 0 && '+'}{total}</strong>
                  <span>{h.nombre} <small>{abreviaturas[h.atributo]}</small></span>
                  <Puntos habilidad={h} editar={edicion} cambiar={valor => asignar(h.id, valor)} />
                </li>;
              })}
            </ul>
          </section>
        ))}
      </div>
      {edicion && <p className="ayuda">El total suma el atributo y los puntos asignados. Pulsa el último punto marcado para quitarlo.</p>}
    </fieldset>
  </form>;
}

export function HojaPersonaje({ id }: { id: string }) {
  const [ficha, recibir] = useState<FichaPersonaje | null>(null);
  const [error, cambiarError] = useState('');
  useEffect(() => {
    let vigente = true;
    cargar(id).then(datos => { if (vigente) recibir(datos); })
      .catch(fallo => { if (vigente) cambiarError(mensajeError(fallo)); });
    return () => { vigente = false; };
  }, [id]);

  return <>
    <a className="volver" href="./"><Icono nombre="volver" />Personajes</a>
    {ficha ? <Ficha inicial={ficha} /> : <p className="panel aviso" role="status">{error || 'Cargando ficha…'}</p>}
  </>;
}

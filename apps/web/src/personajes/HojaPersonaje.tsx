import { useEffect, useState, type SubmitEvent } from 'react';
import { edicionPersonaje, type FichaPersonaje } from '@roshar/contracts';
import { calcularHabilidad, maximoPuntosHabilidad, type Atributo } from '@roshar/dominio';
import { guardarUnidades, leerUnidades, type PreferenciasUnidades } from './preferenciasUnidades';
import { Icono } from '../Icono';
import { cargar, guardar, mensajeError } from './api';
import { EstadisticasSecundarias } from './EstadisticasSecundarias';

const grupos = [
  { nombre: 'Físico', icono: 'fisico', atributos: ['fuerza', 'velocidad'], defensa: 'defensaFisica', recurso: 'saludActual', maximo: 'saludMaxima', etiqueta: 'Salud' },
  { nombre: 'Cognitivo', icono: 'cognitivo', atributos: ['intelecto', 'voluntad'], defensa: 'defensaCognitiva', recurso: 'concentracionActual', maximo: 'concentracionMaxima', etiqueta: 'Concentración' },
  { nombre: 'Espiritual', icono: 'espiritual', atributos: ['discernimiento', 'presencia'], defensa: 'defensaEspiritual', recurso: 'investiduraActual', maximo: 'investiduraMaxima', etiqueta: 'Investidura' },
] as const;

const protecciones = {
  defensaFisica: 'Defensa física',
  defensaCognitiva: 'Defensa cognitiva',
  defensaEspiritual: 'Defensa espiritual',
  desvio: 'Desvío',
};

function CasillaProteccion({ campo, valor, edicion }: {
  campo: keyof typeof protecciones;
  valor: number | null;
  edicion: boolean;
}) {
  const desvio = campo === 'desvio';
  return <label className={desvio ? 'proteccion desvio' : 'proteccion defensa'}>
    <span>{desvio ? 'Desvío' : 'Defensa'}</span>
    <span className="insignia">
      <svg aria-hidden="true" viewBox="0 0 68 68" fill="var(--tono)" stroke="currentColor" strokeLinejoin="round">
        {desvio ? <>
          <path d="M3 20 34 5 65 20V57L59 63H9L3 57Z" strokeWidth="2" />
          <path d="M7 23 34 10 61 23V55L57 59H11L7 55Z" fill="var(--papel)" />
        </> : <>
          <path d="M3 11Q11 11 13 4H55Q57 11 65 11V32Q65 55 34 65Q3 55 3 32Z" strokeWidth="2" />
          <path d="M8 15Q14 14 16 9H52Q54 14 60 15V32Q60 51 34 60Q8 51 8 32Z" fill="var(--papel)" />
        </>}
      </svg>
      {edicion
        ? <input type="number" name={campo} aria-label={protecciones[campo]} defaultValue={valor ?? ''} placeholder="—" />
        : <strong>{valor ?? '—'}</strong>}
    </span>
  </label>;
}

const abreviaturas: Record<Atributo, string> = {
  fuerza: 'FUE', velocidad: 'VEL', intelecto: 'INT', voluntad: 'VOL', discernimiento: 'DIS', presencia: 'PRE',
};

const rangos = Array.from({ length: maximoPuntosHabilidad }, (_, i) => i + 1);

type Habilidad = FichaPersonaje['habilidades'][number];

function Puntos({ habilidad, editar, cambiar }: {
  habilidad: Habilidad; editar: boolean; cambiar: (valor: number) => void;
}) {
  return <span className="puntos" role="group" aria-label={habilidad.puntos + ' de ' + maximoPuntosHabilidad + ' puntos'}>
    {rangos.map(numero => {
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

  const [unidades, actualizarUnidades] = useState(leerUnidades);
  const [borrador, cambiarBorrador] = useState<PreferenciasUnidades | null>(null);
  const [avisoUnidades, avisar] = useState(false);

  function confirmarUnidades(preferencias: PreferenciasUnidades) {
    actualizarUnidades(preferencias);
    avisar(!guardarUnidades(preferencias));
    cambiarBorrador(null);
  }

  function cambiarUnidad(cambio: Partial<PreferenciasUnidades>) {
    if (edicion) cambiarBorrador({ ...(borrador ?? unidades), ...cambio });
    else confirmarUnidades({ ...unidades, ...cambio });
  }

  async function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!edicion || guardando) return;
    const campos = new FormData(evento.currentTarget);
    const texto = (clave: string) => String(campos.get(clave) ?? '').trim();
    const opcionales = [...grupos.flatMap(grupo => [grupo.recurso, grupo.maximo]), ...Object.keys(protecciones)];
    const datos = edicionPersonaje.safeParse({
      ...ficha,
      nombre: texto('nombre'),
      nombreJugador: texto('nombreJugador') || null,
      nivel: Number(texto('nivel')),
      ascendencia: texto('ascendencia') || null,
      caminos: texto('caminos').split(',').map(c => c.trim()).filter(Boolean),
      ...Object.fromEntries(opcionales.map(clave => [clave, texto(clave) ? Number(texto(clave)) : null])),
    });
    if (!datos.success) {
      cambiarError('Revisa el nombre, el nivel y los valores numéricos. Cada camino admite hasta 120 caracteres.');
      return;
    }
    bloquear(true);
    try {
      await guardar(ficha.id, datos.data);
      const actualizada = { ...ficha, ...datos.data, habilidades: ficha.habilidades };
      if (borrador) confirmarUnidades(borrador);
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

  function campoAtributo(atributo: Atributo) {
    return <label className="atributo">{atributo}
      {edicion ? <input required type="number" defaultValue={ficha[atributo]}
        onChange={e => modificar({ ...ficha, [atributo]: Number(e.target.value) })} />
        : <strong>{ficha[atributo]}</strong>}
    </label>;
  }

  return <form onSubmit={enviar}>
    <fieldset disabled={guardando}>
      <div className="portada cabecera">
        <div>
          <div className="antetitulo">Hoja de personaje</div>
          {edicion
            ? <input className="nombre-personaje" required name="nombre" aria-label="Nombre del personaje"
                maxLength={120} defaultValue={ficha.nombre} />
            : <h1>{ficha.nombre}</h1>}
        </div>
        <div className="acciones">
          {edicion ? <>
            <button type="button" className="secundario" onClick={() => {
              modificar(original);
              cambiarBorrador(null);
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
      <div className="grupos" key={edicion ? 'edicion' : 'lectura'}>
        {grupos.map(({ nombre, icono, atributos, defensa, recurso, maximo, etiqueta }) => (
          <section key={nombre} className={'panel grupo ' + icono}>
            <h2><Icono nombre={icono} tamano={23} />{nombre}</h2>
            <div className="atributos">
              {campoAtributo(atributos[0])}
              <CasillaProteccion campo={defensa} valor={ficha[defensa]} edicion={edicion} />
              {campoAtributo(atributos[1])}
            </div>
            <div className="recursos">
              <div className="recurso" role="group" aria-label={etiqueta}>
                <span>{etiqueta}</span>
                <span className="valores-recurso">
                  {edicion ? <>
                    <input name={recurso} type="number" aria-label={etiqueta + ' actual'} defaultValue={ficha[recurso] ?? ''} placeholder="—" />
                    <span aria-hidden="true">/</span>
                    <input name={maximo} type="number" aria-label={etiqueta + ' máxima'} defaultValue={ficha[maximo] ?? ''} placeholder="—" />
                  </> : <strong aria-label={`${ficha[recurso] ?? 'Sin definir'} de ${ficha[maximo] ?? 'sin definir'}`}>
                    {ficha[recurso] ?? '—'}/{ficha[maximo] ?? '—'}
                  </strong>}
                </span>
              </div>
              {recurso === 'saludActual' && <CasillaProteccion campo="desvio" valor={ficha.desvio} edicion={edicion} />}
            </div>
            <ul>
              {ficha.habilidades.filter(h => atributos.some(a => a === h.atributo)).map(h => {
                const base = ficha[h.atributo];
                const total = calcularHabilidad(base, h.puntos);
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
      <EstadisticasSecundarias ficha={ficha} edicion={edicion} modificar={modificar}
        preferencias={borrador ?? unidades} cambiarUnidad={cambiarUnidad} />
      {avisoUnidades && <p role="status">El navegador no pudo guardar las unidades. Se usarán mientras tengas esta ficha abierta.</p>}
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

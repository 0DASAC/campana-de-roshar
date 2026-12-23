// Mantiene y valida el borrador de una ficha antes de guardar o cancelar su edición.
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { EdicionPersonaje, FichaPersonaje } from '@roshar/contracts';
import { Acciones, Aviso, Boton, CabeceraPagina, Campo, Etiqueta, Panel } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import { combinarFicha, esquemaFormulario, textoOpcional } from '../modelos/modeloFicha';
import type { PreferenciasUnidades } from '../servicios/preferenciasUnidades';
import { GruposAtributos } from '../componentes/GruposAtributos';
import { EstadisticasSecundarias } from '../componentes/EstadisticasSecundarias';
import estilos from './FormularioFicha.module.css';
import identidad from '../componentes/Identidad.module.css';

type Propiedades = {
  ficha: FichaPersonaje;
  alCancelar: () => void;
  alGuardar: (datos: EdicionPersonaje) => Promise<void>;
  error: string;
  preferencias: PreferenciasUnidades;
  cambiarUnidad: (cambio: Partial<PreferenciasUnidades>) => void;
};

export function FormularioFicha({ ficha, alCancelar, alGuardar, error, preferencias, cambiarUnidad }: Propiedades) {
  const { register, control, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<EdicionPersonaje>({
    defaultValues: ficha,
    resolver: zodResolver(esquemaFormulario),
  });
  const actual = useWatch({ control, compute: datos => combinarFicha(ficha, datos) });
  const caminos = actual.caminos.length ? actual.caminos : [''];
  const edicion = { registrar: register, cambiar: setValue };
  return <form onSubmit={handleSubmit(alGuardar)}>
    <fieldset className={estilos.formulario} disabled={isSubmitting}>
      <CabeceraPagina compacta antetitulo="Hoja de personaje" acciones={<Acciones>
        <Boton variante="secundario" onClick={alCancelar}>Cancelar</Boton>
        <Boton type="submit"><Icono nombre="guardar" />{isSubmitting ? 'Guardando…' : 'Guardar'}</Boton>
      </Acciones>}>
        <Campo className={estilos.nombre} required {...register('nombre')} aria-label="Nombre del personaje"
          maxLength={120} aria-invalid={!!errors.nombre} />
      </CabeceraPagina>
      {error && <Aviso error>{error}</Aviso>}
      {Object.keys(errors).length > 0 && <Aviso error>
        {errors.nombre ? 'Escribe el nombre del personaje.' : 'Revisa el nivel, los valores numéricos y los caminos de la ficha.'}
      </Aviso>}
      <Panel className={identidad.campos}>
        <Etiqueta>Nivel<Campo required type="number" min={1} {...register('nivel', { valueAsNumber: true })} /></Etiqueta>
        <Etiqueta>Jugador<Campo maxLength={120} {...register('nombreJugador', { setValueAs: textoOpcional })} /></Etiqueta>
        <Etiqueta>Ascendencia<Campo maxLength={120} {...register('ascendencia', { setValueAs: textoOpcional })} /></Etiqueta>
        <div className={estilos.caminos}>
          <Etiqueta htmlFor="camino-0">Caminos</Etiqueta>
          {caminos.map((_, indice) => <div key={indice} className={estilos.camino}>
            <Campo id={'camino-' + indice} aria-label={'Camino ' + (indice + 1)}
              placeholder="Sin definir" maxLength={120} {...register(`caminos.${indice}`)} />
            {caminos.length > 1 && <button type="button" aria-label={'Quitar camino ' + (indice + 1)}
              onClick={() => setValue('caminos', caminos.filter((_, i) => indice !== i))}>
              <Icono nombre="borrar" />
            </button>}
            {indice === caminos.length - 1 && <button type="button" aria-label="Añadir camino" title="Añadir camino"
              onClick={() => setValue('caminos', [...caminos, ''])}>
              <Icono nombre="sumar" />
            </button>}
          </div>)}
        </div>
      </Panel>
      <GruposAtributos ficha={actual} edicion={edicion} />
      <p className={estilos.ayuda}>El total suma el atributo y los puntos asignados. Pulsa el último punto marcado para quitarlo.</p>
      <EstadisticasSecundarias ficha={actual} edicion={edicion} preferencias={preferencias} cambiarUnidad={cambiarUnidad} />
    </fieldset>
  </form>;
}

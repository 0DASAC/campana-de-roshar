// Recoge y valida el nombre para solicitar la creación de un personaje.
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { entradaCrearPersonaje, type ResumenPersonaje } from '@roshar/contracts';
import { Acciones, Aviso, Boton, Campo, Dialogo, Etiqueta } from '../../componentes/Controles';

type Propiedades = {
  personaje: ResumenPersonaje | null;
  alCerrar: () => void;
  alConfirmar: (nombre: string) => Promise<void>;
  ocupado: boolean;
  error: string;
};

export function FormularioPersonaje({ personaje, alCerrar, alConfirmar, ocupado, error }: Propiedades) {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(entradaCrearPersonaje) });
  return <Dialogo titulo={personaje ? 'Eliminar personaje' : 'Nuevo personaje'} ocupado={ocupado} alCerrar={alCerrar}>
    <form onSubmit={personaje
      ? evento => { evento.preventDefault(); void alConfirmar(personaje.nombre); }
      : handleSubmit(datos => alConfirmar(datos.nombre))}>
      {personaje
        ? <p>Se eliminarán la ficha de <strong>{personaje.nombre}</strong> y sus puntos de habilidad. Esta acción no se puede deshacer.</p>
        : <Etiqueta>Nombre del personaje<Campo {...register('nombre')} required maxLength={120}
            aria-invalid={!!errors.nombre} autoFocus placeholder="Escribe un nombre" /></Etiqueta>}
      {errors.nombre && <Aviso error>Escribe el nombre del personaje.</Aviso>}
      {error && <Aviso error>{error}</Aviso>}
      <Acciones>
        <Boton variante="secundario" onClick={alCerrar} disabled={ocupado}>Cancelar</Boton>
        <Boton type="submit" variante={personaje ? 'peligro' : 'primario'} disabled={ocupado}>
          {ocupado ? 'Procesando…' : personaje ? 'Eliminar' : 'Crear personaje'}
        </Boton>
      </Acciones>
    </form>
  </Dialogo>;
}

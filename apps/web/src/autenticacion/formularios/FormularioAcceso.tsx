import { Aviso, Boton, Campo, Etiqueta } from '../../componentes/Controles';
import estilos from '../Cuenta.module.css';

type Propiedades = {
  registro: boolean;
  ocupado: boolean;
  error: string;
  enviar: (datos: FormData) => void;
};

export function FormularioAcceso({ registro, ocupado, error, enviar }: Propiedades) {
  return <form className={estilos.campos} onSubmit={evento => {
    evento.preventDefault();
    enviar(new FormData(evento.currentTarget));
  }}>
    <Etiqueta>Nombre de usuario
      <Campo required name="nombre" autoComplete="username" minLength={3} maxLength={30} />
    </Etiqueta>
    {registro && <>
      <small>Usa de 3 a 30 letras, números, puntos, guiones o guiones bajos. Este nombre aparecerá en tus fichas.</small>
      <Etiqueta>Correo electrónico<Campo required name="correo" type="email" autoComplete="email" /></Etiqueta>
    </>}
    <Etiqueta>Contraseña
      <Campo required name="clave" type="password" minLength={15} maxLength={128}
        autoComplete={registro ? 'new-password' : 'current-password'} />
    </Etiqueta>
    {registro && <>
      <small>Usa al menos 15 caracteres.</small>
      <Etiqueta>Confirmar contraseña<Campo required name="confirmacion" type="password" autoComplete="new-password" /></Etiqueta>
    </>}
    {error && <Aviso error>{error}</Aviso>}
    <Boton type="submit" disabled={ocupado}>{ocupado ? 'Procesando…' : registro ? 'Crear cuenta' : 'Entrar'}</Boton>
  </form>;
}

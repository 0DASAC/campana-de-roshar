import { useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react';
import estilos from './Controles.module.css';

type BotonProps = Omit<ComponentProps<'button'>, 'className'> & {
  variante?: 'primario' | 'secundario' | 'peligro' | 'borrar';
};

export function Boton({ variante = 'primario', type = 'button', ...atributos }: BotonProps) {
  return <button type={type} {...atributos} className={estilos[variante]} />;
}

export function Campo({ className = '', ...atributos }: ComponentProps<'input'>) {
  return <input {...atributos} className={estilos.campo + ' ' + className} />;
}

export function Etiqueta({ className = '', ...atributos }: ComponentProps<'label'>) {
  return <label {...atributos} className={estilos.etiqueta + ' ' + className} />;
}

export function Selector(atributos: Omit<ComponentProps<'select'>, 'className'>) {
  return <select {...atributos} className={estilos.campo} />;
}

export function Panel({ className = '', ...atributos }: ComponentProps<'div'>) {
  return <div {...atributos} className={estilos.panel + ' ' + className} />;
}

export function Acciones({ children }: { children: ReactNode }) {
  return <div className={estilos.acciones}>{children}</div>;
}

export function Aviso({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return <div role={error ? 'alert' : 'status'} className={error ? estilos.error : estilos.aviso}>{children}</div>;
}

export function CabeceraPagina({ antetitulo, children, acciones, compacta }: {
  antetitulo: string; children: ReactNode; acciones?: ReactNode; compacta?: boolean;
}) {
  return <div className={compacta ? estilos.compacta : estilos.portada}>
    <div>
      <div className={estilos.antetitulo}>{antetitulo}</div>
      {children}
    </div>
    {acciones}
  </div>;
}

export function Dialogo({ titulo, alCerrar, ocupado, children, sinMarco }: {
  titulo: string; alCerrar: () => void; ocupado: boolean; children: ReactNode;
  sinMarco?: boolean;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const elemento = dialogo.current!;
    elemento.showModal();
    return () => elemento.close();
  }, []);
  return <dialog ref={dialogo} className={sinMarco ? estilos.sinMarco : estilos.dialogo} aria-label={titulo}
    onCancel={evento => { evento.preventDefault(); if (!ocupado) alCerrar(); }}>
    {!sinMarco && <h2>{titulo}</h2>}
    {children}
  </dialog>;
}

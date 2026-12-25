import type { ReactNode } from 'react';
import { Icono } from './Icono';
import estilos from './MarcoCarta.module.css';

type Propiedades = {
  titulo: string;
  tipo: ReactNode;
  alCerrar?: () => void;
  children: ReactNode;
};

export function MarcoCarta({ titulo, tipo, alCerrar, children }: Propiedades) {
  return <article className={estilos.carta} aria-label={titulo}>
    <header className={estilos.cabecera}>
      <div className={estilos.tipo}>
        {tipo}
      </div>
      <h2>{titulo}</h2>
      {alCerrar && <button type="button" aria-label="Cerrar" onClick={alCerrar}><Icono nombre="cerrar" /></button>}
    </header>
    {children}
  </article>;
}

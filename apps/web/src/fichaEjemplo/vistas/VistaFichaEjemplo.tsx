import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import { CabeceraPagina, Panel } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import { ResumenFicha } from '../../personajes/componentes/ResumenFicha';
import { rutaInicio } from '../../rutas/rutas';
import estilos from './VistaFichaEjemplo.module.css';

type Propiedades = ComponentProps<typeof ResumenFicha> & {
  puntos: number;
  modificador: number;
};

export function VistaFichaEjemplo({ puntos, modificador, ...resumen }: Propiedades) {
  const { nombre, fuerza, saludActual, saludMaxima } = resumen.ficha;
  return <>
    <Link className={estilos.personajes} to={rutaInicio}><Icono nombre="volver" />Enciclopedia</Link>
    <CabeceraPagina compacta antetitulo="Hoja de personaje de ejemplo" acciones={null}>
      <h1>{nombre}</h1>
    </CabeceraPagina>
    <Panel className={estilos.guia}>
      <p>{nombre} quiere trepar por una pared de roca. Busca <strong>Atletismo</strong> en el grupo Físico.
        Las siglas FUE indican que usa Fuerza. Al sumar Fuerza ({fuerza}) y los puntos de entrenamiento ({puntos}),
        obtienes un modificador de <strong>{modificador >= 0 && '+'}{modificador}</strong>.</p>
      <p>En <strong>Salud</strong>, {saludActual}/{saludMaxima} significa que a {nombre} le quedan {saludActual} puntos de un máximo de {saludMaxima}.
        La concentración y la investidura se leen igual.</p>
      <p>Esta ficha muestra una selección de habilidades. Puedes probar las unidades de medida sin cambiar tus preferencias.</p>
    </Panel>
    <ResumenFicha {...resumen} />
  </>;
}

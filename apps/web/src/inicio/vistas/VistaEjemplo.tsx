import { useState } from 'react';
import { Link } from 'react-router';
import { CabeceraPagina, Panel } from '../../componentes/Controles';
import { Icono } from '../../componentes/Icono';
import { leerUnidades } from '../../personajes/servicios/preferenciasUnidades';
import { ResumenFicha } from '../../personajes/vistas/VistaFicha';
import { rutaInicio } from '../../rutas/rutas';
import { fichaEjemplo } from '../fichaEjemplo';
import estilos from './Inicio.module.css';

export function VistaEjemplo() {
  const [unidades, actualizar] = useState(leerUnidades);
  return <>
    <Link className={estilos.personajes} to={rutaInicio}><Icono nombre="volver" />Enciclopedia</Link>
    <CabeceraPagina compacta antetitulo="Hoja de personaje de ejemplo" acciones={null}>
      <h1>{fichaEjemplo.nombre}</h1>
    </CabeceraPagina>
    <Panel className={estilos.guia}>
      <p>Lira quiere trepar por una pared de roca. Busca <strong>Atletismo</strong> en el grupo Físico.
        Las siglas FUE indican que usa Fuerza. Sus 2 de Fuerza y 1 punto de entrenamiento suman un modificador de <strong>+3</strong>.</p>
      <p>En <strong>Salud</strong>, 8/12 significa que a Lira le quedan 8 puntos de un máximo de 12.
        La concentración y la investidura se leen igual.</p>
      <p>Esta ficha muestra una selección de habilidades. Puedes probar las unidades de medida sin cambiar tus preferencias.</p>
    </Panel>
    <ResumenFicha ficha={fichaEjemplo} preferencias={unidades}
      cambiarUnidad={cambio => actualizar(actuales => ({ ...actuales, ...cambio }))} />
  </>;
}

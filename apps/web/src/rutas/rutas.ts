// Centraliza los enlaces de la campaña y la enciclopedia.
export const rutaInicio = '/';
export const rutaEjemplo = '/enciclopedia/hoja-de-personaje';
export const rutaEstados = '/enciclopedia/estados';
export const rutaCartasEvento = '/enciclopedia/complicaciones-y-oportunidades';
export const rutaObjetos = '/objetos';
export const rutaPersonajes = '/personajes';
export const patronFicha = rutaPersonajes + '/:id';
export const rutaFicha = (id: string) => rutaPersonajes + '/' + encodeURIComponent(id);

export const rutaCaminos = '/enciclopedia/caminos';

export const rutaOrdenesRadiantes = '/enciclopedia/ordenes-radiantes';

export const rutaAcceso = '/iniciar-sesion';
export const rutaRegistro = '/registro';
export const rutaCuenta = '/mi-cuenta';

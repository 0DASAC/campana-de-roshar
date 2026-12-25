// Centraliza los enlaces de la campaña y la enciclopedia.
export const rutaInicio = '/';
export const rutaEjemplo = '/enciclopedia/hoja-de-personaje';
export const rutaObjetos = '/enciclopedia/objetos';
export const rutaPersonajes = '/personajes';
export const patronFicha = rutaPersonajes + '/:id';
export const rutaFicha = (id: string) => rutaPersonajes + '/' + encodeURIComponent(id);

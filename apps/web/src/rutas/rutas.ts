export const rutaObjetos = '/objetos';
export const rutaPersonajes = '/personajes';
export const patronFicha = rutaPersonajes + '/:id';
export const rutaFicha = (id: string) => rutaPersonajes + '/' + encodeURIComponent(id);

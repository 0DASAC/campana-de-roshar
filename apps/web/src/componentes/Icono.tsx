const trazos = {
  candado: 'M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  cerrar: 'M5 5 19 19M5 19 19 5',
  sumar: 'M12 5v14M5 12h14',
  volver: 'M20 12H4m7-7-7 7 7 7',
  abrir: 'm9 5 7 7-7 7',
  borrar: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  editar: 'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
  guardar: 'm4 12 5 5L20 6',
  fisico: 'm4 3 4 1 11 11-4 4L4 8zM13 21l8-8m-4 4 4 4M4 21l3-3M3 13l8 8M15 8l3-4 3-1-1 4-3 3M6 16l3-3',
  cognitivo: 'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM12 2v2m0 16v2',
  espiritual: 'm12 1 2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5zM5 5l1 1m12 0 1-1M5 19l1-1m12 0 1 1',
  persona: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0Z',
  peso: 'M15 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM6 9h12l3 12H3Z',
  movimiento: 'M3 8h12M3 16h12m-6-4h12m-5-5 5 5-5 5',
  dado: 'm12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5M3 7l9 5v10m-5-9v1m10-1v1',
};

export function Icono({ nombre, tamano = 18 }: { nombre: keyof typeof trazos; tamano?: number }) {
  return <svg aria-hidden="true" width={tamano} height={tamano} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={trazos[nombre]} />
  </svg>;
}

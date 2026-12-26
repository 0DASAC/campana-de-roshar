import { expect, test } from '@playwright/test';

test('el catálogo abre el árbol completo y restaura el fondo al volver', async ({ page }) => {
  const especialidades = ['Espía', 'Ladrón', 'Asesino'].map((nombre, orden) => ({ id: nombre, nombre, orden }));
  await page.route('**/api/caminos', ruta => ruta.fulfill({ json: [{
    id: 'agente', nombre: 'Agente', tipo: 'camino', icono: null, imagen: '/caminos/agente.png', especialidades,
    talentos: especialidades.flatMap(({ id }) => [1, 2].map(columna => ({
      id: id + columna, nombre: 'Talento de prueba', texto: 'Descripción del talento.',
      especialidadId: id, fila: 1, columna, tipoAccion: 'Siempre activo', prerrequisito: null, conexionesA: [], conexionesB: [],
    }))),
  }] }));
  await page.goto('/enciclopedia/caminos');
  const tabla = page.getByRole('table', { name: 'Catálogo de caminos' });
  await expect(tabla).toContainText('Espía, Ladrón, Asesino');
  const fondo = () => page.evaluate(() => getComputedStyle(document.body, '::before').backgroundImage);
  const anterior = await fondo();
  await tabla.getByRole('link', { name: 'Agente' }).click();
  await expect.poll(fondo).toContain('/caminos/agente.png');
  expect(await page.evaluate(() => getComputedStyle(document.body, '::before').backgroundSize)).toMatch(/^(?:max\(.+\)|[0-9]+px)(?: auto)?$/);
  await expect(page.getByRole('article')).toHaveCount(6);
  const ultima = page.getByRole('heading', { name: 'Asesino' });
  expect(await ultima.evaluate(elemento => elemento.getBoundingClientRect().right <= innerWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('link', { name: 'Volver a caminos' }).click();
  await expect.poll(fondo).toBe(anterior);
});

test('los talentos son opacos, conservan su altura y se conectan sin diagonales', async ({ page }) => {
  const talentos = [1, 2, 3, 4].map(numero => ({
    id: String(numero), nombre: 'Talento', texto: numero === 1 ? 'Texto largo. '.repeat(25) : 'Breve.',
    especialidadId: 'espia', fila: numero === 1 ? 1 : numero - 1, columna: numero === 2 ? 2 : 1,
    tipoAccion: 'Siempre activo', prerrequisito: null, conexionesB: [],
    conexionesA: numero === 1 ? ['2', '3', '4'].map(talentoBId => ({ talentoAId: '1', talentoBId })) : [],
  }));
  await page.route('**/api/caminos', ruta => ruta.fulfill({ json: [{
    id: 'agente', nombre: 'Agente', tipo: 'camino', icono: null, imagen: '/caminos/agente.png',
    especialidades: [{ id: 'espia', nombre: 'Espía', orden: 0 }], talentos,
  }] }));
  await page.goto('/enciclopedia/caminos/agente');
  const tarjetas = page.getByRole('article');
  await expect(tarjetas).toHaveCount(4);
  const altura = (indice: number) => tarjetas.nth(indice).evaluate(nodo => nodo.clientHeight);
  expect(await altura(0)).toBeGreaterThan(await altura(1));
  await expect(tarjetas.first()).toHaveCSS('background-color', 'rgb(255, 254, 249)');
  const trazos = page.locator('section:has(article) svg path');
  await expect(trazos).toHaveCount(3);
  expect(await tarjetas.nth(0).evaluate(n => n.getBoundingClientRect().top)).toBe(await tarjetas.nth(1).evaluate(n => n.getBoundingClientRect().top));
  await expect(trazos.nth(0)).toHaveAttribute('d', /^M [\d.]+ [\d.]+ H [\d.]+$/);
  await expect(trazos.nth(1)).toHaveAttribute('d', /^M [\d.]+ [\d.]+ V [\d.]+$/);
  await expect(trazos.nth(2)).toHaveAttribute('d', / H -[\d.]+ V [\d.]+ H [\d.]+$/);
});

test('conecta el principal con cada especialidad y sus dos talentos iniciales', async ({ page }) => {
  const especialidades = ['Espía', 'Ladrón', 'Asesino'].map((nombre, orden) => ({ id: nombre, nombre, orden }));
  const comun = { texto: 'Texto', tipoAccion: 'Siempre activo', prerrequisito: null, conexionesA: [], conexionesB: [] };
  const iniciales = especialidades.flatMap(({ id }) => [1, 2].map(columna => ({
    ...comun, id: id + columna, nombre: 'Inicial', especialidadId: id, fila: 1, columna,
  })));
  const principal = {
    ...comun, id: 'principal', nombre: 'Principal', especialidadId: null, fila: null, columna: null,
    conexionesB: iniciales.map(t => ({ talentoAId: t.id, talentoBId: 'principal' })),
  };
  await page.route('**/api/caminos', ruta => ruta.fulfill({ json: [{
    id: 'agente', nombre: 'Agente', tipo: 'camino', icono: null, imagen: '/caminos/agente.png', especialidades, talentos: [principal, ...iniciales],
  }] }));
  await page.goto('/enciclopedia/caminos/agente');
  const trazos = page.locator('div:has(> [data-talento="principal"]) > svg path');
  await expect(trazos).toHaveCount(9);
  const cabeceras = page.locator('[data-especialidad]');
  const filas = await cabeceras.evaluateAll(nodos => new Set(nodos.map(n => n.getBoundingClientRect().top)).size);
  await expect(trazos.and(page.locator('[d*="H -"]'))).toHaveCount(filas - 1);
});

test('carga los seis glifos del catálogo y conserva el del guerrero al abrir su detalle', async ({ page }) => {
  await page.goto('/enciclopedia/caminos');
  const tabla = page.getByRole('table', { name: 'Catálogo de caminos' });
  for (const nombre of ['Agente', 'Cazador', 'Enviado', 'Erudito', 'Guerrero', 'Líder']) {
    const icono = tabla.getByRole('link', { name: nombre }).locator('img');
    const id = nombre.toLowerCase().replace('í', 'i');
    await expect(icono).toHaveAttribute('src', `/caminos/iconos/${id}.svg`);
    await expect.poll(() => icono.evaluate(imagen => (imagen as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await tabla.getByRole('link', { name: 'Guerrero' }).click();
  const titulo = page.getByRole('heading', { name: 'Guerrero', level: 1 });
  await expect(titulo.locator('img')).toHaveAttribute('src', '/caminos/iconos/guerrero.svg');
});

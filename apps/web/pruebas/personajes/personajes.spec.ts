import { test, expect } from '@playwright/test';
import { respuestaFichaPersonaje } from '@roshar/contracts';

test('crea un personaje y permite cancelar o confirmar el borrado', async ({ page }) => {
  const nombre = 'Lira ' + crypto.randomUUID().slice(0, 8);
  await page.goto('/');
  await page.getByRole('link', { name: 'Ver personajes' }).click();
  await page.getByRole('button', { name: 'Nuevo personaje' }).click();
  await page.getByLabel('Nombre del personaje').fill(nombre);
  await page.getByRole('button', { name: 'Crear personaje' }).click();
  await expect(page.getByRole('heading', { name: nombre })).toBeVisible();
  await page.getByRole('link', { name: 'Personajes', exact: true }).click();
  const fila = page.getByRole('row').filter({ hasText: nombre });
  await expect(fila).toBeVisible();
  await page.getByLabel('Eliminar a ' + nombre).click();
  await page.getByRole('button', { name: 'Cancelar' }).click();
  await expect(fila).toBeVisible();
  await page.getByLabel('Eliminar a ' + nombre).click();
  await page.getByRole('button', { name: 'Eliminar', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(fila).toHaveCount(0);
});

test('abre enlaces anteriores y recuerda las unidades sin cambiar las medidas', async ({ page, request }) => {
  const creado = await request.post('/api/personajes', { data: { nombre: 'Exploradora' } });
  expect(creado.status()).toBe(201);
  const { id } = await creado.json();
  const api = '/api/personajes/' + id;
  try {
    const ficha = await (await request.get(api)).json();
    expect((await request.put(api, { data: { ...ficha, movimientoMetros: 3 } })).status()).toBe(204);
    await page.goto('/?personaje=' + id);
    await expect(page.getByRole('heading', { name: 'Exploradora' })).toBeVisible();
    await expect(page).toHaveURL('/personajes/' + id);
    await page.getByLabel('Unidad de movimiento').selectOption('pies');
    await expect(page.getByText('9,8', { exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByLabel('Unidad de movimiento')).toHaveValue('pies');
    expect((await (await request.get(api)).json()).movimientoMetros).toBe(3);
  } finally {
    await request.delete(api);
  }
});

test('crea, edita, recarga y elimina una ficha en la campaña', async ({ page, request }) => {
  const nombre = 'Lira ' + crypto.randomUUID().slice(0, 8);
  await page.goto('/');
  await page.getByRole('link', { name: 'Ver personajes' }).click();
  await page.getByRole('button', { name: 'Nuevo personaje' }).click();
  await page.getByLabel('Nombre del personaje').fill(nombre);
  await page.getByRole('button', { name: 'Crear personaje' }).click();
  await expect(page.getByRole('heading', { name: nombre })).toBeVisible();
  const ruta = new URL(page.url()).pathname;
  expect(ruta).toMatch(/^\/personajes\/[^/]+$/);
  const api = '/api' + ruta;
  await page.getByText('Editar ficha').click();
  await page.getByLabel('Salud actual').fill('0');
  await page.getByLabel('Salud máxima').fill('12');
  await page.getByLabel('Camino 1').fill('Erudito, médico');
  await page.getByLabel('Añadir camino').click();
  await page.getByLabel('Camino 2', { exact: true }).fill('Explorador');
  await page.getByLabel('Cantidad de dados').fill('2');
  await page.getByLabel('Caras por dado').selectOption('8');
  await page.getByLabel('Agilidad, asignar 2 puntos').click();
  await page.getByRole('spinbutton', { name: /^velocidad$/i }).fill('3');
  await page.getByText('Guardar', { exact: true }).click();
  await expect(page.getByText('Editar ficha')).toBeVisible();
  await page.reload();
  await expect(page.getByText('2d8')).toBeVisible();
  await expect(page.getByText('+5', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  const ficha = respuestaFichaPersonaje.parse(await (await request.get(api)).json());
  expect(ficha.caminos).toEqual(['Erudito, médico', 'Explorador']);
  expect(ficha.saludActual).toBe(0);
  expect(ficha.saludMaxima).toBe(12);
  expect(ficha.habilidades).toHaveLength(18);
  const invalida = { ...ficha, nombre: 'No guardar', habilidades: ficha.habilidades.slice(1) };
  expect((await request.put(api, { data: invalida })).status()).toBe(400);
  expect(await (await request.get(api)).json()).toEqual(ficha);

  await page.getByText('Editar ficha').click();
  await page.getByLabel('Quitar camino 1').click();
  await page.getByLabel('Agilidad, asignar 1 punto', { exact: true }).first().click();
  await page.getByText('Guardar', { exact: true }).click();
  await expect(page.getByText('Editar ficha')).toBeVisible();
  const actualizada = respuestaFichaPersonaje.parse(await (await request.get(api)).json());
  expect(actualizada.caminos).toEqual(['Explorador']);
  expect(actualizada.habilidades.find(h => h.id === 'agilidad')?.puntos).toBe(1);
  await page.getByRole('link', { name: 'Personajes', exact: true }).click();
  await page.getByLabel('Eliminar a ' + nombre).click();
  await page.getByRole('button', { name: 'Eliminar', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect((await request.get(api)).status()).toBe(404);
});

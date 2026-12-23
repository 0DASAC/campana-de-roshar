import { test, expect } from '@playwright/test';

test('crea un personaje y permite cancelar o confirmar el borrado', async ({ page }) => {
  const nombre = 'Lira ' + crypto.randomUUID().slice(0, 8);
  await page.goto('/');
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

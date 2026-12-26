import { registrar } from '../autenticacion/registrar';
import { expect, test } from '@playwright/test';

test('accede desde el inicio y abre una carta larga desde el teclado', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Catálogo de objetos/ }).click();
  await expect(page).toHaveURL('/objetos');
  await page.reload();
  await expect(page.getByRole('navigation', { name: 'Registros de campaña' })).toHaveCount(0);
  const tabla = page.getByRole('table', { name: 'Catálogo de objetos' });
  await expect(tabla.getByRole('button')).toHaveCount(52);
  await expect(tabla.getByRole('button').first()).toHaveText('Alabarda');
  const abrir = tabla.getByRole('button', { name: 'Moldeador de almas' });
  await abrir.focus();
  const posicion = await page.evaluate(() => window.scrollY);
  await abrir.press('Enter');
  const carta = page.getByRole('dialog', { name: 'Moldeador de almas' });
  await expect(carta).toBeVisible();
  await expect(carta).toContainText('Diez Esencias');
  await expect(carta.getByRole('img')).toHaveJSProperty('complete', true);
  expect(await carta.getByRole('img').evaluate(imagen => (imagen as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  expect(await carta.evaluate(elemento => elemento.scrollTop)).toBe(0);
  await carta.getByText(/Este antiguo dispositivo/).scrollIntoViewIfNeeded();
  expect(await carta.evaluate(elemento => elemento.scrollWidth <= elemento.clientWidth)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(abrir).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(posicion);
  await tabla.getByRole('row').filter({ hasText: 'Esferas (30 marcos)' }).click();
  await expect(page.getByRole('dialog')).toContainText('30 marcos');
  await expect(page.getByRole('dialog')).toContainText('gemas de tonos rojos y dorados');
  await page.getByRole('button', { name: 'Cerrar' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await registrar(page.request);
  await page.goBack();
  await page.getByRole('link', { name: 'Ver personajes' }).click();
  await expect(page.getByRole('button', { name: 'Nuevo personaje' })).toBeVisible();
  await expect(page.getByRole('table', { name: 'Catálogo de objetos' })).toHaveCount(0);
});

test('reintenta el catálogo y mantiene los datos si falta una ilustración', async ({ page }) => {
  await page.route('**/api/objetos', ruta => ruta.fulfill({ status: 503 }), { times: 1 });
  await page.route('**/assets/dolorial-aumentador-*.svg', ruta => ruta.abort());
  await page.goto('/objetos');
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await page.getByRole('button', { name: 'Dolorial (aumentador)' }).click();
  const carta = page.getByRole('dialog');
  await expect(carta).toContainText('Ilustración no disponible');
  await expect(carta).toContainText('1d6 vital');
  await expect(carta).toContainText('Cargas3');
});

test('resuelve las 52 ilustraciones y adapta el detalle de las armas al ancho disponible', async ({ page }) => {
  await page.goto('/objetos');
  const tabla = page.getByRole('table');
  const imagenes = tabla.locator('img');
  await expect(imagenes).toHaveCount(52);
  const titulos = await imagenes.evaluateAll(async elementos => Promise.all(elementos.map(async elemento => {
    const svg = await (await fetch((elemento as HTMLImageElement).src)).text();
    return new DOMParser().parseFromString(svg, 'image/svg+xml').querySelector('title')?.textContent;
  })));
  expect(titulos).toEqual(await tabla.getByRole('button').allTextContents());

  await tabla.getByRole('button', { name: 'Espada larga' }).click();
  const carta = page.getByRole('dialog');
  await expect(carta).toContainText('2 · Con pericia 1');
  await expect(carta.getByRole('heading', { name: 'Espada larga' })).toBeVisible();
  const imagen = await carta.getByRole('img').boundingBox();
  const valores = await carta.getByText('1d8 laceración').boundingBox();
  if (!imagen || !valores) throw new Error('Falta la ilustración o el daño.');
  if (await page.evaluate(() => matchMedia('(max-width: 640px)').matches)) {
    expect(valores.y).toBeGreaterThanOrEqual(imagen.y + imagen.height);
  } else {
    expect(valores.x).toBeGreaterThanOrEqual(imagen.x + imagen.width);
  }
});

test('sitúa las habilidades de la armadura esquirlada después de la ilustración', async ({ page }) => {
  await page.goto('/objetos');
  await page.getByRole('button', { name: 'Armadura esquirlada' }).click();
  const carta = page.getByRole('dialog');
  const recarga = await carta.getByText('Recarga:', { exact: true }).boundingBox();
  const imagen = await carta.getByRole('img').boundingBox();
  const atributos = await carta.getByText('Atributos mejorados:', { exact: true }).boundingBox();
  if (!recarga || !imagen || !atributos) throw new Error('Falta una sección de la armadura.');
  expect(recarga.y).toBeGreaterThanOrEqual(imagen.y + imagen.height);
  expect(atributos.y).toBeGreaterThanOrEqual(imagen.y + imagen.height);
});

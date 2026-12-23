import { expect, test } from '@playwright/test';

test('navega entre índices y abre una carta larga desde el teclado', async ({ page }) => {
  await page.goto('/personajes');
  await page.getByRole('link', { name: 'Objetos' }).click();
  await expect(page).toHaveURL('/objetos');
  await page.reload();
  await expect(page.getByRole('link', { name: 'Objetos' })).toHaveAttribute('aria-current', 'page');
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
  await expect(page.getByRole('dialog')).toContainText('Solo se dispone del reverso');
  await page.getByRole('button', { name: 'Cerrar' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.goBack();
  await expect(page.getByRole('button', { name: 'Nuevo personaje' })).toBeVisible();
});

test('reintenta el catálogo y mantiene los datos si falta una ilustración', async ({ page }) => {
  await page.route('**/assets/objetos-*.json', ruta => ruta.fulfill({ status: 503 }), { times: 1 });
  await page.route('**/assets/dolorial-aumentador-*.svg', ruta => ruta.abort());
  await page.goto('/objetos');
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await page.getByRole('button', { name: 'Dolorial (aumentador)' }).click();
  const carta = page.getByRole('dialog');
  await expect(carta).toContainText('Ilustración no disponible');
  await expect(carta).toContainText('1d6 vital');
  await expect(carta).toContainText('Cargas3');
});

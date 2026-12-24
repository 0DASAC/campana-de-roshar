import { expect, test } from '@playwright/test';

test('recarga el ejemplo y consulta el catálogo desde la enciclopedia', async ({ page }) => {
  await page.goto('/');
  for (const nombre of ['Iniciar sesión', 'Registrarse']) {
    await expect(page.getByRole('navigation', { name: 'Cuenta' }).getByRole('button', { name: nombre })).toBeDisabled();
    await expect(page.getByRole('main').getByRole('button', { name: nombre })).toBeDisabled();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('link', { name: /Hoja de personaje/ }).click();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Lira' })).toBeVisible();
  const movimiento = page.getByLabel('Unidad de movimiento');
  await movimiento.selectOption('pies');
  await expect(movimiento).toHaveValue('pies');
  await page.getByRole('link', { name: 'Enciclopedia' }).click();
  await page.getByRole('link', { name: /Hoja de personaje/ }).click();
  await expect(movimiento).toHaveValue('m');
  await page.getByRole('link', { name: 'Enciclopedia' }).click();
  await page.getByRole('link', { name: /Catálogo de objetos/ }).click();
  await expect(page.getByRole('table', { name: 'Catálogo de objetos' })).toBeVisible();
  await page.getByRole('link', { name: 'Campaña de Roshar' }).click();
  await expect(page).toHaveURL('/');
});

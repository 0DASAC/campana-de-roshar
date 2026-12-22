import { test, expect } from '@playwright/test';

test('crea un personaje y permite cancelar o confirmar el borrado', async ({ page }) => {
  const nombre = 'Lira ' + crypto.randomUUID().slice(0, 8);
  await page.goto('/');
  await page.getByRole('button', { name: 'Nuevo personaje' }).click();
  await page.getByLabel('Nombre del personaje').fill(nombre);
  await page.getByRole('button', { name: 'Crear personaje' }).click();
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

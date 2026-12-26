import { expect, test } from '@playwright/test';

test('consulta las nueve órdenes y sus talentos y conserva el detalle al recargar', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Órdenes radiantes/ }).click();
  await expect(page.getByRole('heading', { name: 'Órdenes radiantes', exact: true })).toBeVisible();
  await expect(page.locator('li a')).toHaveCount(9);
  await page.getByRole('link', { name: 'Corredor del Viento', exact: true }).click();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Corredor del Viento', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Primer Ideal/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Vínculo con honorspren' })).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('--imagen-banner', /corredor_del_viento.png/);
  await page.getByRole('link', { name: 'Volver a órdenes radiantes' }).click();
  await expect(page.locator('li a')).toHaveCount(9);
  await page.goto('/enciclopedia/ordenes-radiantes/inexistente');
  await expect(page.getByText('No se encontró la orden radiante.')).toBeVisible();
});

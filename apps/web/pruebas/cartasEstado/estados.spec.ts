import { expect, test } from '@playwright/test';
test('consulta y filtra los estados desde la enciclopedia', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Estados/ }).click();
  await page.reload();
  const tabla = page.getByRole('table', { name: 'Catálogo de estados' });
  await expect(tabla.getByRole('button')).toHaveCount(14);
  await page.getByLabel('Tipo de carta').selectOption('ventaja');
  await expect(tabla.getByRole('button')).toHaveCount(4);
  await tabla.getByRole('button', { name: 'Mejorado' }).click();
  const dialogo = page.getByRole('dialog', { name: 'Mejorado' });
  await expect(dialogo).toContainText('♦');
  await page.keyboard.press('Escape');
  await expect(dialogo).toHaveCount(0);
  await expect(tabla.getByRole('button', { name: 'Mejorado' })).toBeFocused();
});

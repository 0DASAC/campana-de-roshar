import { expect, test } from '@playwright/test';

test('consulta cartas desde la enciclopedia y cambia de tipo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Complicaciones y oportunidades/ }).click();
  await page.reload();
  await page.getByLabel('Carta', { exact: true }).selectOption({ label: 'La emoción' });
  await expect(page.getByRole('heading', { name: 'La emoción' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Combate' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Conversación' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Empresa' })).toBeVisible();
  await page.getByLabel('Tipo de carta').selectOption('oportunidad');
  await expect(page.getByRole('heading', { name: 'La emoción' })).toHaveCount(0);
  await expect(page.getByLabel('Carta', { exact: true }).locator('option')).toHaveCount(27);
});

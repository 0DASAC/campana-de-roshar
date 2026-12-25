import { expect, test } from '@playwright/test';

test('consulta cartas desde la enciclopedia y cambia de tipo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Complicaciones y oportunidades/ }).click();
  await page.reload();
  await page.getByLabel('Tipo de carta').selectOption({ label: 'Todos' });
  await expect(page.getByRole('table').getByRole('button')).toHaveCount(52);
  await page.getByRole('button', { name: 'La emoción' }).click();
  await expect(page.getByRole('heading', { name: 'La emoción' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Combate' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Conversación' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Empresa' })).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'La emoción' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'La emoción' })).toBeFocused();
  await page.getByLabel('Tipo de carta').selectOption('oportunidad');
  await expect(page.getByRole('heading', { name: 'La emoción' })).toHaveCount(0);
  await expect(page.getByRole('table', { name: 'Catálogo de cartas' }).getByRole('button')).toHaveCount(26);
  await page.getByRole('table').getByRole('button').first().click();
  await page.getByRole('dialog').getByRole('button', { name: 'Cerrar' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

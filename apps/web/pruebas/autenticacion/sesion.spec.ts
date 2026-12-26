import { expect, test } from '@playwright/test';
import { headers, registrar } from './registrar';

test('conserva el borrador al reintentar la comprobación de sesión', async ({ page }) => {
  await registrar(page.request);
  const alta = await page.request.post('/api/personajes', { headers, data: { nombre: 'Lira' } });
  await page.goto('/personajes/' + (await alta.json()).id);
  await page.getByText('Editar ficha').click();
  const nombre = page.getByLabel('Nombre del personaje');
  await nombre.fill('Cambio sin guardar');
  await page.route('**/api/auth/get-session*', ruta => ruta.fulfill({ status: 503, json: {} }), { times: 1 });
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(page.getByRole('alert')).toContainText('No se pudo comprobar');
  await expect(nombre).toBeHidden();
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await expect(nombre).toBeVisible();
  await expect(nombre).toHaveValue('Cambio sin guardar');
});

test('vuelve al acceso si la sesión caduca al crear un personaje', async ({ page }) => {
  await registrar(page.request);
  await page.goto('/personajes');
  await expect(page.getByText('Aún no hay personajes')).toBeVisible();
  await page.getByRole('button', { name: 'Nuevo personaje' }).click();
  await page.getByLabel('Nombre del personaje').fill('Lira');
  await page.context().clearCookies();
  await page.getByRole('button', { name: 'Crear personaje' }).click();
  await expect(page).toHaveURL('/iniciar-sesion');
  await expect(page.getByRole('button', { name: 'Cerrar sesión' })).toHaveCount(0);
});

test('distingue un fallo del servidor de las credenciales incorrectas', async ({ page }) => {
  await page.goto('/iniciar-sesion');
  await page.getByLabel('Nombre de usuario').fill('Sol');
  await page.getByLabel('Contraseña').fill(crypto.randomUUID());
  for (const [status, mensaje] of [[503, 'no está disponible'], [401, 'incorrectos'], [429, 'Demasiados intentos']] as const) {
    await page.route('**/api/auth/sign-in/username', ruta => ruta.fulfill({ status, json: {} }), { times: 1 });
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByRole('alert')).toContainText(mensaje);
  }
});

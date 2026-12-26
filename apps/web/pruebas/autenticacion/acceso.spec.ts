import { expect, test } from '@playwright/test';
import { headers } from './registrar';

test('registra una cuenta, cierra sesión y vuelve a la ficha solicitada al identificarse', async ({ page }) => {
  const nombre = 'Luna' + crypto.randomUUID().slice(0, 8);
  const correo = nombre.toLowerCase() + '@example.org';
  const clave = crypto.randomUUID();
  await page.goto('/personajes');
  await expect(page).toHaveURL('/iniciar-sesion');
  await page.getByRole('link', { name: 'Registrarse' }).click();
  await expect(page.getByRole('heading', { name: 'Crear cuenta' })).toBeVisible();
  await page.getByLabel('Nombre de usuario').fill(nombre);
  await page.getByLabel('Correo electrónico').fill(correo);
  await page.getByLabel('Contraseña', { exact: true }).fill(clave);
  await page.getByLabel('Confirmar contraseña').fill('otra');
  await page.getByRole('button', { name: 'Crear cuenta' }).click();
  await expect(page.getByRole('alert')).toContainText('no coinciden');
  await page.getByLabel('Confirmar contraseña').fill(clave);
  await page.getByRole('button', { name: 'Crear cuenta' }).click();
  await expect(page).toHaveURL('/personajes');
  const alta = await page.request.post('/api/personajes', { headers, data: { nombre: 'Aurora' } });
  const ruta = '/personajes/' + (await alta.json()).id;
  await page.getByRole('button', { name: 'Mi cuenta' }).click();
  await expect(page.getByText(correo)).toBeVisible();
  await page.getByRole('button', { name: 'Cerrar sesión' }).click();
  await expect(page).toHaveURL('/');
  await page.goto(ruta);
  await page.getByLabel('Nombre de usuario').fill(nombre);
  await page.getByLabel('Contraseña').fill(clave);
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page).toHaveURL(ruta);
  await expect(page.getByText(nombre, { exact: true })).toBeVisible();
});

test('al registrarse desde el inicio ofrece crear el primer personaje en lugar del aviso', async ({ page }) => {
  const nombre = 'Sol' + crypto.randomUUID().slice(0, 8);
  const clave = crypto.randomUUID();
  await page.goto('/');
  await page.getByRole('main').getByRole('button', { name: 'Registrarse' }).click();
  await page.getByLabel('Nombre de usuario').fill(nombre);
  await page.getByLabel('Correo electrónico').fill(nombre + '@example.org');
  await page.getByLabel('Contraseña', { exact: true }).fill(clave);
  await page.getByLabel('Confirmar contraseña').fill(clave);
  await page.getByRole('button', { name: 'Crear cuenta' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByText('Aún no hay personajes')).toBeVisible();
  await page.getByRole('button', { name: 'Nuevo personaje' }).click();
  await expect(page.getByLabel('Nombre del personaje')).toBeVisible();
});

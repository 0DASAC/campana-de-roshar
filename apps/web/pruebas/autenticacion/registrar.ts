import { expect, type APIRequestContext } from '@playwright/test';

export const headers = { origin: 'http://127.0.0.1:4173' };

export async function registrar(cliente: APIRequestContext) {
  const username = 'sol' + crypto.randomUUID().slice(0, 12);
  // Simula clientes distintos para que la batería no agote el límite de registro de una sola IP.
  const respuesta = await cliente.post('/api/auth/sign-up/email', {
    headers: { ...headers, 'x-forwarded-for': '192.0.2.' + (1 + crypto.getRandomValues(new Uint8Array(1))[0]! % 254) },
    data: { username, email: username + '@example.org', password: crypto.randomUUID() },
  });
  expect(respuesta.status()).toBe(200);
  return username;
}

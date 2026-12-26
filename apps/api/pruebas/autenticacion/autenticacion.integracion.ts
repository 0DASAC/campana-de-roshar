import { expect, it } from 'vitest';
import { getDatabase } from '@roshar/database';
import { GET, POST } from '../../src/app/api/auth/[...all]/route';

it('registra un jugador, protege su clave, revoca la sesión y permite volver con su nombre', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) throw new Error('Se necesita la base temporal.');
  const origin = process.env.BETTER_AUTH_URL!;
  const datos = { username: 'Nómada', email: 'nomada@example.org', password: crypto.randomUUID(), role: 'administrador' };
  const enviar = (ruta: string, cuerpo: object, cookie = '') => POST(new Request(origin + '/api/auth/' + ruta, {
    method: 'POST', headers: { origin, cookie, 'content-type': 'application/json', 'x-forwarded-for': '192.0.2.1' },
    body: JSON.stringify(cuerpo),
  }));
  const alta = await enviar('sign-up/email', datos);
  expect(alta.status).toBe(200);
  const cookie = alta.headers.get('set-cookie')!.split(';')[0]!;
  const consultar = async () => (await GET(new Request(origin + '/api/auth/get-session', { headers: { cookie } }))).json();
  expect(await consultar()).toMatchObject({ user: { name: datos.username, role: 'jugador' } });
  const cuenta = await getDatabase().cuenta.findFirstOrThrow({ where: { usuario: { correo: datos.email } } });
  expect(cuenta.contrasenia).toMatch(/^\$argon2id\$/);
  expect((await enviar('sign-out', {}, cookie)).status).toBe(200);
  expect(await consultar()).toBeNull();
  expect((await enviar('sign-in/username', { username: 'nómada', password: datos.password })).status).toBe(200);
});

it('renueva la cookie junto con la caducidad de la sesión en PostgreSQL', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) throw new Error('Se necesita la base temporal.');
  const origin = process.env.BETTER_AUTH_URL!;
  const alta = await POST(new Request(origin + '/api/auth/sign-up/email', {
    method: 'POST', headers: { origin, 'content-type': 'application/json' },
    body: JSON.stringify({ username: 'Renovar', email: 'renovar@example.org', password: crypto.randomUUID() }),
  }));
  const cookie = alta.headers.get('set-cookie')!.split(';')[0]!;
  const { user } = await alta.json();
  const anterior = new Date(Date.now() + 3600_000);
  await getDatabase().sesion.updateMany({ where: { usuarioId: user.id }, data: { expiraEn: anterior } });
  const respuesta = await GET(new Request(origin + '/api/auth/get-session', { headers: { cookie } }));
  expect(respuesta.headers.get('set-cookie')).toContain('Max-Age=604800');
  const sesion = await getDatabase().sesion.findFirstOrThrow({ where: { usuarioId: user.id } });
  expect(sesion.expiraEn.getTime()).toBeGreaterThan(anterior.getTime());
});

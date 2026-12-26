import { expect, it } from 'vitest';
import { getDatabase } from '@roshar/database';
import { POST } from '../../src/app/api/auth/[...all]/route';
import { conUsuario } from '../../src/autenticacion/conUsuario';

it('comprueba la sesión sin prolongarla al consultar personajes', async () => {
  if (!process.env.BASE_PRUEBAS || process.env.DATABASE_URL !== process.env.BASE_PRUEBAS) throw new Error('Se necesita la base temporal.');
  const origin = process.env.BETTER_AUTH_URL!;
  const alta = await POST(new Request(origin + '/api/auth/sign-up/email', {
    method: 'POST', headers: { origin, 'content-type': 'application/json' },
    body: JSON.stringify({ username: 'Consulta', email: 'consulta@example.org', password: crypto.randomUUID() }),
  }));
  const cookie = alta.headers.get('set-cookie')!.split(';')[0]!;
  const { user } = await alta.json();
  const expiraEn = new Date(Date.now() + 3600_000);
  const where = { usuarioId: user.id };
  await getDatabase().sesion.updateMany({ where, data: { expiraEn } });
  const peticion = new Request(origin + '/api/personajes', { headers: { cookie } });
  const respuesta = await conUsuario(peticion, async id => Response.json(id));
  expect(await respuesta.json()).toBe(user.id);
  expect((await getDatabase().sesion.findFirstOrThrow({ where })).expiraEn).toEqual(expiraEn);
});

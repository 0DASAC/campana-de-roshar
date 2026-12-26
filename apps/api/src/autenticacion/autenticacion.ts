// Configura las cuentas, los roles y las sesiones persistentes de Better Auth.
import { betterAuth } from 'better-auth';
import { admin, username } from 'better-auth/plugins';
import { adminAc, userAc } from 'better-auth/plugins/admin/access';
import { prismaAdapter } from '@better-auth/prisma-adapter';
import { hash, verify } from '@node-rs/argon2';
import { getDatabase } from '@roshar/database';

const fechas = { createdAt: 'creadoEn', updatedAt: 'actualizadoEn' };

export function origenWeb() {
  const origen = process.env.BETTER_AUTH_URL;
  if (!origen && process.env.NODE_ENV === 'production') throw new Error('Falta BETTER_AUTH_URL.');
  return new URL(origen || 'http://127.0.0.1:5173').origin;
}

function configurar() {
  return betterAuth({
    baseURL: origenWeb(),
    database: prismaAdapter(getDatabase(), { provider: 'postgresql', transaction: true }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 15,
      password: {
        hash: clave => hash(clave, { memoryCost: 19456, timeCost: 2, parallelism: 1 }),
        verify: ({ hash, password }) => verify(hash, password),
      },
    },
    user: {
      modelName: 'usuario',
      fields: { ...fechas, name: 'nombre', email: 'correo', emailVerified: 'correoVerificado', image: 'imagen' },
    },
    session: {
      modelName: 'sesion',
      expiresIn: 7 * 24 * 3600,
      fields: { ...fechas, userId: 'usuarioId', expiresAt: 'expiraEn', ipAddress: 'direccionIp', userAgent: 'agenteUsuario' },
    },
    account: {
      modelName: 'cuenta',
      fields: {
        ...fechas, userId: 'usuarioId', accountId: 'cuentaId', providerId: 'proveedorId',
        password: 'contrasenia', accessToken: 'tokenAcceso', refreshToken: 'tokenRenovacion',
        idToken: 'tokenIdentidad', scope: 'alcance', accessTokenExpiresAt: 'accesoExpiraEn',
        refreshTokenExpiresAt: 'renovacionExpiraEn',
      },
    },
    verification: {
      modelName: 'verificacion',
      fields: { ...fechas, identifier: 'identificador', value: 'valor', expiresAt: 'expiraEn' },
    },
    rateLimit: {
      enabled: true, storage: 'database', modelName: 'limiteSolicitud',
      fields: { key: 'clave', count: 'cantidad', lastRequest: 'ultimaPeticion' },
      customRules: { '/sign-in/username': { window: 60, max: 5 }, '/sign-up/email': { window: 60, max: 10 } },
    },
    plugins: [
      username({
        displayUsername: false,
        usernameValidator: nombre => /^[\p{L}\p{N}_.-]+$/u.test(nombre),
        schema: { user: { fields: { username: 'nombreUsuario' } } },
      }),
      admin({
        defaultRole: 'jugador', adminRoles: ['administrador'],
        roles: { jugador: userAc, administrador: adminAc },
        schema: {
          user: { fields: { role: 'rol', banned: 'bloqueado', banReason: 'motivoBloqueo', banExpires: 'bloqueoHasta' } },
          session: { fields: { impersonatedBy: 'suplantadaPor' } },
        },
      }),
    ],
  });
}

let instancia: ReturnType<typeof configurar> | undefined;
export function autenticacion() {
  return instancia ??= configurar();
}

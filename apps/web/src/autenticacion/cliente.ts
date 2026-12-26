// Comparte la sesión de Better Auth entre la cabecera y las vistas privadas.
import { createAuthClient } from 'better-auth/react';
import { usernameClient } from 'better-auth/client/plugins';

export const cliente = createAuthClient({ plugins: [usernameClient()] });

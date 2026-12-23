import type { UseFormRegister, UseFormSetValue } from 'react-hook-form';
import type { EdicionPersonaje } from '@roshar/contracts';

export type Edicion = {
  registrar: UseFormRegister<EdicionPersonaje>;
  cambiar: UseFormSetValue<EdicionPersonaje>;
};

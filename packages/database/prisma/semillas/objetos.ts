// Reúne las cartas con las relaciones que la carga sincroniza por identificador.
import type { Prisma } from '../../src/generated/prisma/client';
import { armas } from './armas';
import { armaduras } from './armaduras';
import { fabriales } from './fabriales';
import { equipos } from './equipos';
import { monedas } from './monedas';
import { recompensas } from './recompensas';

type Carta = Required<Prisma.ObjetoCreateManyInput> & {
  arma?: { create: Required<Prisma.ArmaCreateWithoutObjetoInput> };
  armadura?: { create: Prisma.ArmaduraCreateWithoutObjetoInput };
  rasgos: { create: Prisma.RasgoObjetoCreateWithoutObjetoInput[] };
  habilidades: { create: Prisma.HabilidadObjetoCreateWithoutObjetoInput[] };
};

export const objetos: Carta[] = [
  ...armas, ...armaduras, ...fabriales, ...equipos, ...monedas, ...recompensas,
];

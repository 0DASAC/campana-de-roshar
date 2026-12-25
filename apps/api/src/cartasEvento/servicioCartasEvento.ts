// Recupera y adapta las cartas para el contrato público de consulta.
import { esquemaCartasEvento } from '@roshar/contracts';
import { getDatabase } from '@roshar/database';

export async function listarCartasEvento() {
  const cartas = await getDatabase().cartaEvento.findMany({ orderBy: [{ tipo: 'asc' }, { titulo: 'asc' }, { id: 'asc' }] });
  return esquemaCartasEvento.parse(cartas.map(({ id, tipo, titulo, textoCombate, textoConversacion, textoEmpresa }) => ({
    id, tipo, titulo, textos: { combate: textoCombate, conversacion: textoConversacion, empresa: textoEmpresa },
  })));
}

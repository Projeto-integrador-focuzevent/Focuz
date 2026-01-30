import type { Evento, StatusEventos } from "@/@types/eventos";
import { api } from "@/services/api";

export async function buscarEventos(
  pagina: number,
  titulo?: string,
  cidadeId?: string,
  categoriaEventoId?: string,
  signal?: AbortSignal,
  itemsPorPagina?: number,
  statusEventos?: StatusEventos,
  usuarioId?: string,
  isPago?: boolean,
  maisAcessados?: boolean
) {
  const response = await api.get<Evento[]>(`/eventos/`, {
    params: {
      total: itemsPorPagina || 8,
      pagina,
      pesquisaTitulo: titulo,
      cidadeId,
      categoriaEventoId,
      statusEventos,
      usuarioId,
      isPago,
      maisAcessados,
    },
    signal,
  });

  return response.data;
}

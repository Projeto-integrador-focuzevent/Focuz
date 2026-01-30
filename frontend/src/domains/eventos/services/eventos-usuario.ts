import type { Evento, PeriodoFiltroEvento } from "@/@types/eventos";
import { api } from "@/services/api";

export async function buscarEventosUsuario(
  signal?: AbortSignal,
  maisAcessados?: number,
  periodo?: PeriodoFiltroEvento
) {
  const response = await api.get<Evento[]>(`/eventos/me`, {
    params: {
      maisAcessados: maisAcessados,
      periodo,
    },
    signal,
  });

  return response.data;
}

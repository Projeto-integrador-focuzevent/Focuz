import type { Evento } from "@/@types/eventos";
import { api } from "@/services/api";

export async function buscarEventoUnico(
  EventoId: string,
  signal?: AbortSignal
) {
  const response = await api.get<Evento>(`/eventos/${EventoId}`, {
    signal,
  });

  return response.data;
}

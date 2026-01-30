import type { EventoImpulsionado } from "@/@types/eventos";
import { api } from "@/services/api";

export async function buscarEventosImpulsionados(signal?: AbortSignal) {
  const response = await api.get<EventoImpulsionado[]>(
    `/eventos/todos/impulsionados`,
    {
      signal,
    }
  );

  return response.data;
}

import type { EventoImpulsionado } from "@/@types/eventos";
import { api } from "@/services/api";

export async function buscarEventoUnicoImpulsionado(
  contarAcessos: boolean,
  EventoImpulsoId: string,
  signal?: AbortSignal
) {
  const response = await api.get<EventoImpulsionado>(
    `/eventos/unico/impulsionado/${EventoImpulsoId}?contarAcessos=${contarAcessos || false}`,
    {
      signal,
    }
  );

  return response.data;
}

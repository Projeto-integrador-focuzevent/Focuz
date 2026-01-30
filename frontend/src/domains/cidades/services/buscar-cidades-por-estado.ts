import type { Cidade } from "@/@types/cidades";
import { api } from "@/services/api";

export async function buscarCidadesPorEstado(
  estadoId: string,
  signal: AbortSignal
) {
  const response = await api.get<Cidade[]>(`/cidades/${estadoId}`, { signal });

  return response.data;
}

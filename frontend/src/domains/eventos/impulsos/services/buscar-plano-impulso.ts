import type { PlanoImpulso } from "@/@types/plano-impulso";
import { api } from "@/services/api";

export async function buscarPlanoImpulso(signal?: AbortSignal) {
  const response = await api.get<PlanoImpulso>(`/impulso/plano`, {
    signal,
  });

  return response.data;
}

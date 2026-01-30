import type { Estado } from "@/@types/estados";
import { api } from "@/services/api";

export async function buscarEstados(signal: AbortSignal) {
  const response = await api.get<Estado[]>("estados/todos", { signal });

  return response.data;
}

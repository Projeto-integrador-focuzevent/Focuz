import { api } from "@/services/api";

export async function buscarCategorias(signal?: AbortSignal) {
  const response = await api.get(`/categorias`, { signal });

  return response.data;
}

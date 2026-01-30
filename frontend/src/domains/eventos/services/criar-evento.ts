import { apiUpload } from "@/services/api";

export async function criarEvento(formData: FormData, signal?: AbortSignal) {
  const response = await apiUpload.post(`/eventos/criar`, formData, {
    signal,
  });

  return response.data;
}

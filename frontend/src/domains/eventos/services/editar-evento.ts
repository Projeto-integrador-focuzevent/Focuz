import { apiUpload } from "@/services/api";

export async function editarEvento(
  formData: FormData,
  eventoId: string,
  signal?: AbortSignal
) {
  const response = await apiUpload.put(
    `/eventos/atualizar/${eventoId}`,
    formData,
    {
      signal,
    }
  );

  return response.data;
}

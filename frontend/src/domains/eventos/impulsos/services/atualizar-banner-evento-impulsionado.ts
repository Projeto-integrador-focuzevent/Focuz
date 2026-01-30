import { apiUpload } from "@/services/api";

export async function atualizarBannerEventoImpulsionado(
  formData: FormData,
  impulsoEventoId: string,
  signal?: AbortSignal
) {
  const response = await apiUpload.patch(
    `/impulsos/atualizar/banner/${impulsoEventoId}`,
    formData,
    {
      signal,
    }
  );

  return response.data;
}

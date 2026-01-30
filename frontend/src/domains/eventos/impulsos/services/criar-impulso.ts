import { api } from "@/services/api";

export async function criarImpulso(
  eventoId: string,
  impulsoId: string,
  dataHoraInicio: string,
  dataHoraFim: string,
  signal?: AbortSignal
) {
  const response = await api.post<{ url: string }>(
    `/impulsos/criar`,
    { eventoId, impulsoId, dataHoraInicio, dataHoraFim },
    {
      signal,
    }
  );

  return response.data;
}

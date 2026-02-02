import { api } from "@/services/api";

export async function deletarUsuario(signal?: AbortSignal) {
  const response = await api.delete(
    `/usuarios/me/delete`,
    {
      signal,
    }
  );

  return response.data;
}

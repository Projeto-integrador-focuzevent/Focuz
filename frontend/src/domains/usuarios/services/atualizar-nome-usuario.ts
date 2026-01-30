import { api } from "@/services/api";

export async function atualizarNomeUsuario(
  nomeUsuario: string,
  signal?: AbortSignal
) {
  const response = await api.patch(
    `/usuarios/me/nome`,
    { nome: nomeUsuario },
    {
      signal,
    }
  );

  return response.data;
}

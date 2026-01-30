import { api } from "@/services/api";

export async function atualizarSenhaUsuario(
  senhaAtual: string,
  novaSenha: string,
  signal?: AbortSignal
) {
  const response = await api.patch(
    `/usuarios/me/senha`,
    { senhaAtual, novaSenha },
    {
      signal,
    }
  );

  return response.data;
}

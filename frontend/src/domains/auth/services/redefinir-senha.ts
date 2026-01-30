import { api } from "@/services/api";

export async function redefinirSenha(
  email: string,
  codigo: string,
  novaSenha: string,
  signal?: AbortSignal
) {
  const response = await api.post(
    `/auth/redefinir-senha`,
    { email, codigo, novaSenha },
    {
      signal,
    }
  );

  return response.data;
}

import { api } from "@/services/api";

export async function registrarUsuario(
  nome: string,
  email: string,
  senha: string,
  signal?: AbortSignal
) {
  const response = await api.post(
    `/auth/register`,
    { nome, email, senha },
    {
      signal,
    }
  );

  return response.data;
}

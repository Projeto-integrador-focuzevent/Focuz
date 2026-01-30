import { apiUpload } from "@/services/api";

export async function atualizarAvatarUsuario(
  formData: FormData,
  signal?: AbortSignal
) {
  const response = await apiUpload.patch(`/usuarios/me/avatar`, formData, {
    signal,
  });

  return response.data;
}

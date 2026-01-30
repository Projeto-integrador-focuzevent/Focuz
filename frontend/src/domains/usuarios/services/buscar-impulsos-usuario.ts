import type { ImpulsosUsuario } from "@/@types/impulsos";
import { api } from "@/services/api";


export async function buscarImpulsosUsuario(
  pagina: number,
  total: number,
  signal?: AbortSignal
) {
  const response = await api.get<ImpulsosUsuario>(
    `/impulsos/me`,
    {
      params: {
        page: pagina,
        total
      }
      ,
      signal,
    }
  );
  

  return response.data;
}

// services/geocoding.ts
import axios from "axios";

import type { Coordenadas } from "@/@types/geo";

export async function buscarCoordenadasCidade(
  cidade: string,
  estado: string
): Promise<Coordenadas> {
  const resposta = await axios.get(
    "https://nominatim.openstreetmap.org/search",
    {
      params: {
        city: cidade,
        state: estado,
        country: "Brazil",
        format: "json",
        limit: 1,
      },
    }
  );

  if (!resposta.data?.length) {
    throw new Error("Cidade não encontrada");
  }

  return {
    latitude: Number(resposta.data[0].lat),
    longitude: Number(resposta.data[0].lon),
  };
}

export async function buscarCoordenadasPorTexto(
  texto: string,
  cidade: string,
  estado: string
): Promise<Coordenadas | null> {
  const query = [texto, cidade, estado, "Brasil"].filter(Boolean).join(", ");

  const resposta = await axios.get(
    "https://nominatim.openstreetmap.org/search",
    {
      params: {
        q: query,
        format: "json",
        limit: 1,
      },
    }
  );

  if (!resposta.data.length) return null;

  return {
    latitude: Number(resposta.data[0].lat),
    longitude: Number(resposta.data[0].lon),
  };
}

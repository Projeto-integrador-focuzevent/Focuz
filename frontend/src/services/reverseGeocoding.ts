// services/reverseGeocoding.ts
import axios from "axios";

export type EnderecoTexto = {
  rua?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
  numero?: string;
  enderecoCompleto?: string;
};
function montarEnderecoCompleto(endereco: {
  road?: string;
  house_number?: string;
  suburb?: string;
  city?: string;
  town?: string;
  state?: string;
  postcode?: string;
}) {
  const ruaNumero = [endereco.road, endereco.house_number]
    .filter(Boolean)
    .join(", ");

  const bairro = endereco.suburb ? `– ${endereco.suburb}` : "";

  const cidadeEstado = [endereco.city || endereco.town, endereco.state]
    .filter(Boolean)
    .join("/");

  const cep = endereco.postcode ? ` – CEP ${endereco.postcode}` : "";

  return [ruaNumero, bairro, cidadeEstado, cep].filter(Boolean).join(" ");
}

export async function buscarEnderecoPorCoordenadas(
  latitude: number,
  longitude: number
): Promise<EnderecoTexto> {
  const resposta = await axios.get(
    "https://nominatim.openstreetmap.org/reverse",
    {
      params: {
        lat: latitude,
        lon: longitude,
        format: "json",
        addressdetails: 1,
      },
    }
  );

  const endereco = resposta.data.address;

  return {
    rua: endereco.road,
    numero: endereco.house_number,
    bairro: endereco.suburb,
    cidade: endereco.city || endereco.town,
    estado: endereco.state,
    cep: endereco.postcode,
    enderecoCompleto: montarEnderecoCompleto(endereco),
  };
}

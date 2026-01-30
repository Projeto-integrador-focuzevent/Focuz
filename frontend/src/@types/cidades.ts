import type { Estado } from "./estados";

export interface Cidade {
  id: string;
  nome: string;
  estado_id: string;
}

export interface CidadeEstado {
  id: string;
  nome: string;
  estado_id: string;
  estado: Estado;
}
export interface CidadeEstadoEvento {
  id: string;
  nome: string;
  estado: Estado;
}

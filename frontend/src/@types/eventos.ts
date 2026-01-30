import type { CategoriasEvento } from "./categoria-evento";
import type { CidadeEstadoEvento } from "./cidades";
import type { Usuario } from "./usuario";

export interface Evento {
  id: string;
  titulo: string;
  banner_evento_url: string;
  descricao: string;
  acessos: number;
  is_evento_pago: boolean;
  is_impulsonado: boolean;
  latitude: string;
  longitude: string;
  data_hora_inicio: string;
  data_hora_fim: string;
  atualizado_em: string;
  criado_em: string;
  usuario_id: string;
  cidade_id: string;
  categoria_evento_id: string;
  ativo: boolean;
  telefone_contato: string | null;
  instagram: string | null;
  email_contato: string | null;
  cidade: CidadeEstadoEvento;
  usuario: Usuario;
  categoriaEvento: CategoriasEvento;
}

export interface EventoImpulsionado {
  id: string;
  acessos: number;
  banner_url: string;
  evento: Evento;
}

export type StatusEventos =
  | "futuro"
  | "passado"
  | "agora"
  | "agoraFuturo"
  | "todos";

export type PeriodoFiltroEvento =
  | "todo_periodo"
  | "ultima_semana"
  | "ultimo_mes"
  | "ultimos_2_meses"
  | "ultimos_3_meses";

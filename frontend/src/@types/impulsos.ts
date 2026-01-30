import type { Evento } from "./eventos";

export interface ImpulsoUsuario {
  id: string;
  banner_url: string;
  valor_total: string;
  data_hora_inicio: string;
  data_hora_fim: string;
  evento_id: string;
  impulso_id: string;
  metodo_pagamento: string;
  status_pagamento: string;
  atualizado_em: string;
  criado_em: string;
  acessos: number;
  evento: Evento;
}

export interface ImpulsosUsuario {
  pagina: number;
  total: number;
  totalRegistros: number;
  impulsos: ImpulsoUsuario[];
}

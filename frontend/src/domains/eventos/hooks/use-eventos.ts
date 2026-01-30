import React from "react";

import type { Evento, StatusEventos } from "@/@types/eventos";

import { buscarEventos } from "../services/eventos";

interface IUseEventos {
  data: Evento[];
  loading: boolean;
  error: string | null;
}

interface IUseEventosProps {
  pagina: number;
  titulo?: string;
  cidadeId?: string;
  categoriaEventoId?: string;
  itemsPorPagina?: number;
  usuarioId?: string;
  statusEvento?: StatusEventos;
  isPago?: boolean;
  maisAcessados?: boolean;
  setTemMais: React.Dispatch<React.SetStateAction<boolean>>;
}

export function useEventos({
  pagina,
  titulo,
  cidadeId,
  categoriaEventoId,
  itemsPorPagina = 8,
  statusEvento,
  usuarioId,
  isPago,
  maisAcessados,
  setTemMais,
}: IUseEventosProps): IUseEventos {
  const [data, setData] = React.useState<Evento[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();
    const delay = titulo ? 500 : 0;

    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await buscarEventos(
          pagina,
          titulo,
          cidadeId,
          categoriaEventoId,
          controller.signal,
          itemsPorPagina,
          statusEvento,
          usuarioId,
          isPago,
          maisAcessados
        );

        if (data.length < itemsPorPagina) {
          setTemMais(false);
        }
        if (pagina === 1) {
          setData(data);
        } else {
          setData((prev) => (pagina === 1 ? data : [...prev, ...data]));
        }
      } catch (err) {
        console.log(err);
        if (err instanceof Error && err.name !== "CanceledError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }, delay);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [
    pagina,
    titulo,
    cidadeId,
    categoriaEventoId,
    statusEvento,
    itemsPorPagina,
    usuarioId,
    isPago,
    maisAcessados,
    setTemMais,
  ]);

  return { loading, data, error };
}

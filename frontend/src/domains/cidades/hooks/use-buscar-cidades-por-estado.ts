import React from "react";

import type { Cidade } from "@/@types/cidades";

import { buscarCidadesPorEstado } from "../services/buscar-cidades-por-estado";

interface RetornoUseBuscarCidadesPorEstado {
  cidades: Cidade[] | null;
  loading: boolean;
  error: string | null;
}

export function useBuscarCidadesPorEstado(
  estadoId: string
): RetornoUseBuscarCidadesPorEstado {
  const [cidades, setCidades] = React.useState<Cidade[] | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!estadoId) return;
    const controller = new AbortController();

    async function buscarcidadesPorEstadoFetch() {
      try {
        setLoading(true);

        const data = await buscarCidadesPorEstado(estadoId, controller.signal);

        setCidades(data);
        setError(null);
      } catch (err) {
        console.log(err);
        if (err instanceof Error && err.name !== "CanceledError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    buscarcidadesPorEstadoFetch();

    return () => {
      controller.abort();
    };
  }, [estadoId]);

  return { loading, cidades, error };
}

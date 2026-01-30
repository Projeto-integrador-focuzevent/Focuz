import axios from "axios";
import React from "react";

import { deletarEvento } from "../services/deletar-evento";

interface RetornoUseDeletarEvento {
  loading: boolean;
  error: string | null;
  deletarEventoFetch: (eventoId: string) => Promise<void>;
}

export function useDeletarEvento(): RetornoUseDeletarEvento {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const deletarEventoFetch = React.useCallback(async (eventoId: string) => {
    try {
      setLoading(true);
      await deletarEvento(eventoId);
      setError(null);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (err.code === "ERR_CANCELED") {
          return err;
        }

        setError(err.response?.data?.error ?? "Erro ao processar requisição");
        return err.response?.data?.error ?? "Erro ao processar requisição";
      } else {
        setError("Erro inesperado");
        return "Erro inesperado";
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    deletarEventoFetch,
  };
}

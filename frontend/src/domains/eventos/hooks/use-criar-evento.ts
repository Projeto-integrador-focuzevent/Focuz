import axios from "axios";
import React from "react";

import { criarEvento } from "../services/criar-evento";

interface RetornoUseCriarEvento {
  loading: boolean;
  error: string | null;
  criarEventoFetch: (formData: FormData) => Promise<any>;
}

export function useCriarEvento(): RetornoUseCriarEvento {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const criarEventoFetch = React.useCallback(async (formData: FormData) => {
    try {
      setLoading(true);
      await criarEvento(formData);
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
    criarEventoFetch,
  };
}

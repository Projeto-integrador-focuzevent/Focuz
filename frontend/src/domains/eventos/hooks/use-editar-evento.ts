import axios from "axios";
import React from "react";

import { editarEvento } from "../services/editar-evento";

interface RetornoUseEditarEvento {
  loading: boolean;
  error: string | null;
  editarEventoFetch: (
    formData: FormData,
    eventoId: string
  ) => Promise<string | null>;
}

export function useEditarEvento(): RetornoUseEditarEvento {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const editarEventoFetch = React.useCallback(
    async (formData: FormData, eventoId: string): Promise<string | null> => {
      try {
        setLoading(true);
        await editarEvento(formData, eventoId);
        setError(null);
        return null;
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.code === "ERR_CANCELED") {
            return null;
          }
          const error =
            err.response?.data?.error ?? "Erro ao processar requisição";

          setError(error);
          return error;
        } else {
          setError("Erro inesperado");
          return "Erro inesperado";
        }
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    loading,
    error,
    editarEventoFetch,
  };
}

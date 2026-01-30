import axios from "axios";
import React from "react";

import { recuperarSenha } from "../services/recuperar-senha";

interface RetornoUseRecuperarSenha {
  loading: boolean;
  error: string | null;
  recuperarSenhaFetch: (
    email: string
  ) => Promise<RecuperarSenhaResultado | null>;
}

interface RecuperarSenhaResultado {
  error?: string | null;
}

export function useRecuperarSenha(): RetornoUseRecuperarSenha {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const recuperarSenhaFetch = React.useCallback(
    async (email: string): Promise<RecuperarSenhaResultado | null> => {
      try {
        setLoading(true);
        const response = await recuperarSenha(email);
        const error = response.data;
        setError(null);
        return {
          error,
        };
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.code === "ERR_CANCELED") {
            return null;
          }
          setError(err.response?.data?.error ?? "Erro ao processar requisição");
        } else {
          setError("Erro inesperado");
        }
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    loading,
    error,
    recuperarSenhaFetch,
  };
}

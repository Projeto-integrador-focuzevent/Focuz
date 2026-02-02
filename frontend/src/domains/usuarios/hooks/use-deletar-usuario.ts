import axios from "axios";
import React from "react";

import { deletarUsuario } from "../services/deletar-usuario";

interface RetornoUseDeletarUsuario {
  loading: boolean;
  error: string | null;
  deletarUsuarioFetch: () => Promise<
    | {
        error: any;
      }
    | undefined
  >;
}

export function useDeletarUsuario(): RetornoUseDeletarUsuario {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const deletarUsuarioFetch = React.useCallback(async () => {
    try {
      setLoading(true);
      await deletarUsuario();
      setError(null);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (err.code === "ERR_CANCELED") {
          return;
        }
        setError(err.response?.data?.error ?? "Erro ao processar requisição");
        return {
          error: err.response?.data?.error ?? "Erro ao processar requisição",
        };
      } else {
        setError("Erro inesperado");
        return { error: "Erro inesperado" };
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    deletarUsuarioFetch,
  };
}

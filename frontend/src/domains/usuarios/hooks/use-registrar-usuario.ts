import axios from "axios";
import React from "react";

import { registrarUsuario } from "../services/registrar-usuario";

interface RetornoUseRegistrarUsuario {
  loading: boolean;
  error: string | null;
  registrarUsuarioFetch: (
    nome: string,
    email: string,
    senha: string
  ) => Promise<void>;
}

export function useRegistrarUsuario(): RetornoUseRegistrarUsuario {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const registrarUsuarioFetch = React.useCallback(
    async (nome: string, email: string, senha: string) => {
      try {
        setLoading(true);
        await registrarUsuario(nome, email, senha);
        setError(null);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.code === "ERR_CANCELED") {
            return;
          }

          setError(err.response?.data?.error ?? "Erro ao processar requisição");
        } else {
          setError("Erro inesperado");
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
    registrarUsuarioFetch,
  };
}

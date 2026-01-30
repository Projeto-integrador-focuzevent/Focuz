import axios from "axios";
import React from "react";

import { atualizarSenhaUsuario } from "../services/atualizar-senha-usuario";

interface RetornoUseAtualizarNome {
  loading: boolean;
  error: string | null;
  atualizarSenha: (senhaAntiga: string, novaSenha: string) => Promise<void>;
}

export function useAtualizarSenha(): RetornoUseAtualizarNome {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const atualizarSenha = React.useCallback(
    async (senhaAntiga: string, novaSenha: string) => {
      try {
        setLoading(true);
        await atualizarSenhaUsuario(senhaAntiga, novaSenha);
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
    atualizarSenha,
  };
}

import axios from "axios";
import React from "react";

import { atualizarNomeUsuario } from "../services/atualizar-nome-usuario";

interface RetornoUseAtualizarNome {
  carregando: boolean;
  error: string | null;
  atualizarNome: (nomeUsuario: string) => Promise<void>;
}

export function useAtualizarNome(): RetornoUseAtualizarNome {
  const [carregando, setCarregando] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const atualizarNome = React.useCallback(async (nomeUsuario: string) => {
    try {
      setCarregando(true);
      await atualizarNomeUsuario(nomeUsuario);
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
      setCarregando(false);
    }
  }, []);

  return {
    carregando,
    error,
    atualizarNome,
  };
}

import axios from "axios";
import React from "react";

import { atualizarAvatarUsuario } from "../services/atualizar-avatar-usuario";

interface RetornoUseAtualizarAvatar {
  loading: boolean;
  error: string | null;
  atualizarAvatar: (arquivo: File) => Promise<void>;
}

export function useAtualizarAvatar(): RetornoUseAtualizarAvatar {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const atualizarAvatar = React.useCallback(async (arquivo: File) => {
    const controller = new AbortController();
    const formData = new FormData();

    formData.append("avatar", arquivo);

    try {
      setLoading(true);
      await atualizarAvatarUsuario(formData, controller.signal);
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
  }, []);

  return {
    loading,
    error,
    atualizarAvatar,
  };
}

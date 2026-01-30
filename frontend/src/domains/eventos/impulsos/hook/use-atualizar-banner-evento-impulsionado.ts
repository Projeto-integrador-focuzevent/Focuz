import axios from "axios";
import React from "react";

import { atualizarBannerEventoImpulsionado } from "../services/atualizar-banner-evento-impulsionado";

interface RetornoUseAtualizarBannerEventoImpulsionado {
  loading: boolean;
  error: string | null;
  atualizarBannerEventoImpulsionadoFetch: (
    formData: FormData,
    impulsoEventoId: string
  ) => Promise<AtualizarBannerEventoImpulsionadoResultado | null | void>;
}

interface AtualizarBannerEventoImpulsionadoResultado {
  error?: string | null;
}

export function useAtualizarBannerEventoImpulsionado(): RetornoUseAtualizarBannerEventoImpulsionado {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const atualizarBannerEventoImpulsionadoFetch = React.useCallback(
    async (
      formData: FormData,
      impulsoEventoId: string
    ): Promise<AtualizarBannerEventoImpulsionadoResultado | null | void> => {
      try {
        setError(null);
        setLoading(true);
        await atualizarBannerEventoImpulsionado(formData, impulsoEventoId);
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
    },
    []
  );

  return {
    loading,
    error,
    atualizarBannerEventoImpulsionadoFetch,
  };
}

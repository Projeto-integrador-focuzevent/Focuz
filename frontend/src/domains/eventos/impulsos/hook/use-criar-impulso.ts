import axios from "axios";
import React from "react";

import { criarImpulso } from "../services/criar-impulso";

interface RetornoUseCriarImpulso {
  loading: boolean;
  error: string | null;
  data: { url: string } | null;
  criarImpulsoFetch: (
    eventoId: string,
    impulsoId: string,
    dataHoraInicio: string,
    dataHoraFim: string
  ) => Promise<CriarImpulsoResultado | null | void>;
}

interface CriarImpulsoResultado {
  error?: string | null;
}

export function useCriarImpulso(): RetornoUseCriarImpulso {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [data, setData] = React.useState<{ url: string } | null>(null);

  const criarImpulsoFetch = React.useCallback(
    async (
      eventoId: string,
      impulsoId: string,
      dataHoraInicio: string,
      dataHoraFim: string
    ): Promise<CriarImpulsoResultado | null | void> => {
      try {
        setError(null);
        setLoading(true);
        const data = await criarImpulso(
          eventoId,
          impulsoId,
          dataHoraInicio,
          dataHoraFim
        );
        setData(data);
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
    criarImpulsoFetch,
    data,
  };
}

import React from "react";

import type { PlanoImpulso } from "@/@types/plano-impulso";

import { buscarPlanoImpulso } from "../services/buscar-plano-impulso";

interface IUseBuscarPlanosImpulso {
  data: PlanoImpulso | null;
  loading: boolean;
  error: string | null;
}

export function useBuscarPlanosImpulso(): IUseBuscarPlanosImpulso {
  const [data, setData] = React.useState<PlanoImpulso | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function buscarPlanoImpulsoFetch() {
      try {
        setLoading(true);

        const data = await buscarPlanoImpulso(controller.signal);

        setData(data);
        setError(null);
      } catch (err) {
        console.log(err);
        if (err instanceof Error && err.name !== "CanceledError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    buscarPlanoImpulsoFetch();

    return () => {
      controller.abort();
    };
  }, []);

  return {
    data,
    loading,
    error,
  };
}

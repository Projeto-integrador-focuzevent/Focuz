import React from "react";

import type { Estado } from "@/@types/estados";

import { buscarEstados } from "../services/buscar-estados";

interface IUseEventos {
  estados: Estado[] | null;
  loading: boolean;
  error: string | null;
}

export function useBuscarEstados(): IUseEventos {
  const [estados, setEstados] = React.useState<Estado[] | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function buscarEstadosFetch() {
      try {
        setLoading(true);

        const data = await buscarEstados(controller.signal);

        setEstados(data);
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

    buscarEstadosFetch();

    return () => {
      controller.abort();
    };
  }, []);

  return { loading, estados, error };
}

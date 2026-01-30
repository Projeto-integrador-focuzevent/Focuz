import React from "react";

import type { EventoImpulsionado } from "@/@types/eventos";

import { buscarEventosImpulsionados } from "../services/buscar-eventos-impulsionado";

interface IUseBuscarEventosImpulsionados {
  data: EventoImpulsionado[];
  loading: boolean;
  error: string | null;
}

export function useBuscarEventosImpulsionados(): IUseBuscarEventosImpulsionados {
  const [data, setData] = React.useState<EventoImpulsionado[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function buscar() {
      try {
        setLoading(true);
        setError(null);

        const data = await buscarEventosImpulsionados(controller.signal);

        setData(data);
      } catch (err) {
        console.log(err);
        if (err instanceof Error && err.name !== "CanceledError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    buscar();

    return () => {
      controller.abort();
    };
  }, []);

  return { data, loading, error };
}

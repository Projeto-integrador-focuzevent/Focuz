import { AxiosError } from "axios";
import React from "react";

import type { EventoImpulsionado } from "@/@types/eventos";

import { buscarEventoUnicoImpulsionado } from "../services/evento-unico-impulsionado";

interface IUseEventosImpulsionado {
  evento: EventoImpulsionado | null;
  loading: boolean;
  error: string | null;
}

export function useBuscarEventoUnicoImpulsionado(
  eventoId: string,
  contarAcessos: boolean
): IUseEventosImpulsionado {
  const [evento, setEvento] = React.useState<EventoImpulsionado | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function buscarEventoUnicoImpulsionadoFetch() {
      try {
        setLoading(true);

        const data = await buscarEventoUnicoImpulsionado(
          contarAcessos,
          eventoId,
          controller.signal
        );

        setEvento(data);
        setError(null);
      } catch (err) {
        if (err instanceof AxiosError && err.name !== "CanceledError") {
          setError(err.response?.data.error);
        }
      } finally {
        setLoading(false);
      }
    }

    buscarEventoUnicoImpulsionadoFetch();

    return () => {
      controller.abort();
    };
  }, [eventoId, contarAcessos]);

  return { loading, evento, error };
}

import React from "react";

import type { Evento } from "@/@types/eventos";

import { buscarEventoUnico } from "../services/evento-unico";

interface IUseEventos {
  evento: Evento | null;
  loading: boolean;
  error: string | null;
}

export function useEventoUnico({
  eventoId,
}: {
  eventoId: string;
}): IUseEventos {
  const [evento, setEvento] = React.useState<Evento | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function buscarEventoUnicoFetch() {
      try {
        setLoading(true);

        const data = await buscarEventoUnico(eventoId);

        setEvento(data);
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

    buscarEventoUnicoFetch();

    return () => {
      controller.abort();
    };
  }, [eventoId]);

  return { loading, evento, error };
}

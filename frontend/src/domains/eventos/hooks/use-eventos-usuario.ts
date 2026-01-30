import React from "react";

import type { Evento, PeriodoFiltroEvento } from "@/@types/eventos";

import { buscarEventosUsuario } from "../services/eventos-usuario";

interface IUseEventos {
  evento: Evento[] | null;
  loading: boolean;
  error: string | null;
}

export function useEventosUsuario({
  maisAcessados,
  periodo,
}: {
  maisAcessados?: number;
  periodo?: PeriodoFiltroEvento;
}): IUseEventos {
  const [evento, setEvento] = React.useState<Evento[] | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function buscarEventosUsuarioFetch() {
      try {
        setLoading(true);

        const data = await buscarEventosUsuario(
          controller.signal,
          maisAcessados,
          periodo
        );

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

    buscarEventosUsuarioFetch();
    return () => {
      controller.abort();
    };
  }, [maisAcessados, periodo]);

  return { loading, evento, error };
}

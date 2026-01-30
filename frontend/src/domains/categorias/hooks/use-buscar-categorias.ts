import React from "react";

import type { CategoriasEvento } from "@/@types/categoria-evento";

import { buscarCategorias } from "../services/buscar-categorias";

interface RetornoUseBuscarCategorias {
  categorias: CategoriasEvento[] | null;
  loading: boolean;
  error: string | null;
}

export function useBuscarCategorias(): RetornoUseBuscarCategorias {
  const [categorias, setCategorias] = React.useState<CategoriasEvento[] | null>(
    null
  );
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function buscarCategoriasFetch() {
      try {
        setLoading(true);

        const data = await buscarCategorias();

        setCategorias(data);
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

    buscarCategoriasFetch();

    return () => {
      controller.abort();
    };
  }, []);

  return { loading, categorias, error };
}

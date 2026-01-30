import React from "react";

import type { ImpulsosUsuario, ImpulsoUsuario } from "@/@types/impulsos";

import { buscarImpulsosUsuario } from "../services/buscar-impulsos-usuario";

interface IUseBuscarImpulsosUsuario {
  impulsos: ImpulsoUsuario[];
  paginaAtual: number;
  totalPaginas: number;
  totalRegistros: number;
  loading: boolean;
  error: string | null;
}

interface IUseBuscarImpulsosUsuarioProps {
  pagina: number;
  itemsPorPagina?: number;
  setTemMais: React.Dispatch<React.SetStateAction<boolean>>;
}

export function useBuscarImpulsosUsuario({
  pagina,
  itemsPorPagina = 8,
  setTemMais,
}: IUseBuscarImpulsosUsuarioProps): IUseBuscarImpulsosUsuario {
  const [impulsos, setImpulsos] = React.useState<ImpulsoUsuario[]>([]);
  const [paginaAtual, setPaginaAtual] = React.useState(1);
  const [totalPaginas, setTotalPaginas] = React.useState(1);
  const [totalRegistros, setTotalRegistros] = React.useState(0);

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function carregarImpulsos() {
      try {
        setLoading(true);
        setError(null);

        const response: ImpulsosUsuario = await buscarImpulsosUsuario(
          pagina,
          itemsPorPagina,
          controller.signal
        );

        setPaginaAtual(response.pagina);
        setTotalPaginas(response.total);
        setTotalRegistros(response.totalRegistros);
        setTemMais(response.pagina < response.total);

        console.log(response.impulsos);

        setImpulsos(response.impulsos);
      } catch (err) {
        if (err instanceof Error && err.name !== "CanceledError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    carregarImpulsos();

    return () => controller.abort();
  }, [pagina, itemsPorPagina, setTemMais]);

  return {
    impulsos,
    paginaAtual,
    totalPaginas,
    totalRegistros,
    loading,
    error,
  };
}

import { useParams } from "react-router-dom";

import Head from "@/helpers/head";

import { FeedEventos } from "../eventos/feed-eventos";

export function EventosUsuarios() {
  const { usuarioId } = useParams();

  return (
    <div>
      <Head title="Meus Eventos" />
      <FeedEventos usuarioId={usuarioId} />
    </div>
  );
}

import type { Evento } from "@/@types/eventos";

import { EventoCard } from "./evento-card";
import { EventoCardSkeleton } from "./evento-card-skeleton";

export function Feed({
  eventos,
  loading,
}: {
  eventos: Evento[];
  loading: boolean;
}) {
  return (
    <div className=" md:justify-start flex flex-wrap items-center justify-center gap-4">
      {eventos.map((evento) =>
        loading ? (
          <EventoCardSkeleton size="sm" key={evento.id} />
        ) : (
          <EventoCard key={evento.id} evento={evento} size="sm" />
        )
      )}
    </div>
  );
}

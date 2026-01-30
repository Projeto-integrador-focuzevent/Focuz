import { Sparkles } from "lucide-react";
import { Link, Outlet, useParams } from "react-router-dom";

import { TabsNavegacao } from "@/components/tabs-navegacao";
import { Button } from "@/components/ui/button";
import { useUsuario } from "@/contexts/usuario-context";
import { useEventoUnico } from "@/domains/eventos/hooks/use-evento-unico";

export function PaginaEvento() {
  const { eventoId } = useParams();

  const { data } = useUsuario();

  const { evento } = useEventoUnico({ eventoId: eventoId || "" });

  const abas = [
    {
      valor: "informacao_evento",
      rotaAtiva: "/eventos",
      para: `/eventos/${eventoId}`,
      label: "Informação Evento",
    },
    {
      valor: "mapa_endereco",
      rotaAtiva: `/eventos/${eventoId}/mapa`,
      para: `/eventos/${eventoId}/mapa`,
      label: "Mapa Endereço",
    },
    
  ];

  if (!evento) return null;

  return (
    <section className="flex flex-col gap-0 p-2">
      <nav className="max-w-7xl flex flex-wrap justify-between w-full mx-auto space-y-6">
        <TabsNavegacao
          abas={abas}
          className="md:mb-6 flex mb-4"
          tabsListClassName="!flex !flex-warap  !h-auto  "
        />

        {data?.id === evento?.usuario_id && (
          <Link to={`/eventos/impulsionar/${evento?.id}`}>
            <Button className="">
              <Sparkles />
              Impulsonar Evento
            </Button>
          </Link>
        )}
      </nav>

      <div>
        <Outlet />
      </div>
    </section>
  );
}

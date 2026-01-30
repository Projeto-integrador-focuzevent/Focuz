import { Link, Outlet, useParams } from "react-router-dom";

import { TabsNavegacao } from "@/components/tabs-navegacao";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUsuario } from "@/contexts/usuario-context";
import { useBuscarEventoUnicoImpulsionado } from "@/domains/eventos/hooks/use-buscar-evento-unico-impulsionado";
import Loading from "@/helpers/loading";

export function PaginaEventoImpulsionado() {
  const { eventoImpulsoId } = useParams();

  const { evento: eventoImpulsionadoUnico, loading } =
    useBuscarEventoUnicoImpulsionado(eventoImpulsoId || "", false);
  const { data } = useUsuario();

  const abas = [
    {
      valor: "informacao_evento",
      rotaAtiva: `/eventos/impulsionado/unico/${eventoImpulsoId}`,
      para: `/eventos/impulsionado/unico/${eventoImpulsoId}`,
      label: "Informação Evento ",
    },
    {
      valor: "mapa_endereco",
      rotaAtiva: `/eventos/impulsionado/unico/${eventoImpulsoId}/evento/${eventoImpulsionadoUnico?.evento.id}/mapa`,
      para: `/eventos/impulsionado/unico/${eventoImpulsoId}/evento/${eventoImpulsionadoUnico?.evento.id}/mapa`,
      label: "Mapa Endereço",
    },
    {
      valor: "info_evento_impulsionado",
      rotaAtiva: `/eventos/impulsionado/unico/${eventoImpulsoId}/evento/${eventoImpulsionadoUnico?.evento.id}/info`,
      para: `/eventos/impulsionado/unico/${eventoImpulsoId}/evento/${eventoImpulsionadoUnico?.evento.id}/info`,
      label: "Banner Impulso",
      mostrar: !!(
        data && data.id === eventoImpulsionadoUnico?.evento.usuario_id
      ),
    },
  ];
  if (loading) return <Loading />;
  if (!eventoImpulsionadoUnico) {
    return (
      <div className="max-w-7xl container px-4 py-8 mx-auto">
        <Card className="card-hover-1">
          <CardHeader>
            <CardTitle>Nenhum evento impulsionado encontrado</CardTitle>
            <CardDescription>
              Esse impulsionamento não existe, pode ter sido removido, expirado
              ou o link está incorreto.
            </CardDescription>

            <div className="flex gap-2 pt-4">
              <Button asChild variant="secondary" size="sm">
                <Link to="/eventos">Voltar para eventos</Link>
              </Button>
            </div>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-0 p-2">
      <nav className="max-w-7xl ">
        <TabsNavegacao
          abas={abas}
          className="md:mb-6 flex w-auto h-auto mb-4"
          tabsListClassName="!flex !flex-warap  !h-auto  "
        />
      </nav>

      <div>
        <Outlet />
      </div>
    </section>
  );
}

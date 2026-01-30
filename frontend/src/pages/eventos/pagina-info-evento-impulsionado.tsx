import { Calendar, Clock, MapPin, SquarePen, User } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUsuario } from "@/contexts/usuario-context";
import { useBuscarEventoUnicoImpulsionado } from "@/domains/eventos/hooks/use-buscar-evento-unico-impulsionado";

import { PaginaEventoUnicoSkeleton } from "./pagina-evento-unico-skeleton";

export function PaginaInfoEventoImpulsionado() {
  const { data } = useUsuario();
  const { eventoImpulsoId } = useParams();

  const { evento: eventoImpulsionadoUnico, loading } =
    useBuscarEventoUnicoImpulsionado(eventoImpulsoId || "", false);

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // 1) URL inválida (sem id)
  if (!eventoImpulsoId) {
    return (
      <div className="max-w-7xl container px-4 py-8 mx-auto">
        <Card className="card-hover-1">
          <CardHeader>
            <CardTitle>Impulso inválido</CardTitle>
            <CardDescription>
              Não foi possível identificar o impulso na URL.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  // 2) Carregando
  if (loading) return <PaginaEventoUnicoSkeleton />;

  // 3) Carregou e não achou nada

  return (
    <>
      {eventoImpulsionadoUnico && (
        <div className="max-w-7xl container px-4 py-8 mx-auto">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="card-hover flex items-center gap-3">
                {eventoImpulsionadoUnico?.evento?.usuario.foto_url ? (
                  <img
                    src={eventoImpulsionadoUnico?.evento.usuario.foto_url}
                    className="border-border object-cover w-12 h-12 border-2 rounded-lg"
                    alt={eventoImpulsionadoUnico?.evento?.usuario.nome}
                  />
                ) : (
                  <div className="bg-muted border-border flex items-center justify-center w-12 h-12 border-2 rounded-full">
                    <User className="text-muted-foreground w-6 h-6" />
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-muted-foreground text-sm">Criado por</p>
                  <h3 className="text-lg font-semibold truncate">
                    @{eventoImpulsionadoUnico?.evento?.usuario.nome}
                  </h3>
                </div>
              </div>

              {eventoImpulsionadoUnico?.evento &&
                data?.id === eventoImpulsionadoUnico?.evento?.usuario_id && (
                  <div className="flex gap-2">
                    <Button asChild variant="secondary" size="sm">
                      <Link
                        to={`/eventos/impulsionado/${eventoImpulsionadoUnico?.id}`}
                      >
                        <SquarePen className="w-4 h-4 mr-2" />
                        <span className="sm:inline hidden">Alterar Banner</span>
                        <span className="sm:hidden inline">Banner</span>
                      </Link>
                    </Button>
                  </div>
                )}
            </div>

            <div className="h-72 md:h-96 rounded-xl card-hover-1 relative w-full overflow-hidden shadow-lg">
              <img
                src={eventoImpulsionadoUnico?.banner_url}
                alt={eventoImpulsionadoUnico?.evento?.titulo}
                className="object-cover w-full h-full"
              />

              <div className="top-4 right-4 md:flex-col absolute flex flex-row gap-2">
                {eventoImpulsionadoUnico?.evento?.is_evento_pago && (
                  <div className="md:px-4 md:py-2 md:text-sm px-3 py-1 text-xs font-semibold text-white bg-green-500 rounded-full shadow-lg">
                    Evento Pago
                  </div>
                )}

                {eventoImpulsionadoUnico?.evento?.is_impulsonado && (
                  <div className="md:px-4 md:py-2 md:text-sm px-3 py-1 text-xs font-semibold text-white bg-purple-600 rounded-full shadow-lg">
                    Evento Impulsionado
                  </div>
                )}
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-6">
              <Card className="card-hover-1 min-w-0">
                <CardHeader className="min-w-0">
                  <div className="flex flex-col min-w-0 gap-3">
                    <div className="min-w-0">
                      <CardTitle className="md:text-3xl wrap-break-word w-full max-w-full min-w-0 text-2xl whitespace-normal">
                        {eventoImpulsionadoUnico?.evento?.titulo}
                      </CardTitle>

                      <CardDescription className="line-clamp-1 wrap-break-word min-w-0">
                        {eventoImpulsionadoUnico?.evento?.categoriaEvento
                          .titulo || "Categoria não especificada"}
                      </CardDescription>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <div className="bg-muted text-muted-foreground flex items-center gap-2 px-3 py-2 text-sm rounded-lg">
                        <Clock className="w-4 h-4" />
                        <span className="font-medium">
                          Visualizações do Impulsionamento
                        </span>
                        <span className="text-foreground font-semibold">
                          {eventoImpulsionadoUnico?.acessos ?? 0}
                        </span>
                      </div>

                      <div className="bg-muted text-muted-foreground flex items-center gap-2 px-3 py-2 text-sm rounded-lg">
                        <Calendar className="w-4 h-4" />
                        <span className="line-clamp-1">
                          {formatarData(
                            eventoImpulsionadoUnico?.evento?.data_hora_inicio ||
                              ""
                          )}
                        </span>
                      </div>

                      <div className="bg-muted text-muted-foreground flex items-center gap-2 px-3 py-2 text-sm rounded-lg">
                        <MapPin className="w-4 h-4" />
                        <span className="line-clamp-1">
                          {eventoImpulsionadoUnico?.evento?.cidade?.nome || "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

import {
  Calendar,
  Clock,
  Eye,
  Mail,
  MapPin,
  Phone,
  SquarePen,
  Trash,
  User,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useUsuario } from "@/contexts/usuario-context";
import { useBuscarEventoUnicoImpulsionado } from "@/domains/eventos/hooks/use-buscar-evento-unico-impulsionado";

import { PaginaEventoUnicoSkeleton } from "./pagina-evento-unico-skeleton";

export function PaginaEventoUnicoImpulsionado() {
  const { data } = useUsuario();
  const { eventoImpulsoId } = useParams();

  const { evento: eventoImpulsionadoUnico, loading } =
    useBuscarEventoUnicoImpulsionado(eventoImpulsoId || "", true);

  // const { deletarEventoFetch } = useDeletarEvento();
  // const navigate = useNavigate();

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatarHora = (data: string) => {
    return new Date(data).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!eventoImpulsoId || loading) return <PaginaEventoUnicoSkeleton />;

  return (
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
            <div>
              <p className="text-muted-foreground text-sm">Criado por</p>
              <h3 className="text-lg font-semibold">
                @{eventoImpulsionadoUnico?.evento?.usuario.nome}
              </h3>
            </div>
          </div>

          {eventoImpulsionadoUnico?.evento &&
            data?.id === eventoImpulsionadoUnico?.evento?.usuario_id && (
              <div className="flex gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link
                    to={`/eventos/editar/${eventoImpulsionadoUnico?.evento.id}`}
                  >
                    <SquarePen className="w-4 h-4 mr-2" />
                    <span className="sm:inline hidden">Editar</span>
                  </Link>
                </Button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm">
                      <Trash className="w-4 h-4 mr-2" />
                      <span className="sm:inline hidden">Deletar</span>
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-destructive">
                        Deseja realmente excluir este evento?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        Ao confirmar, este evento será excluído permanentemente
                        e não poderá ser recuperado. Esta ação não pode ser
                        desfeita.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction
                        className="bg-destructive hover:bg-destructive/90"
                        // onClick={handleDeleteEvento}
                      >
                        Confirmar Exclusão
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
        </div>

        <div className="h-72 md:h-96 rounded-xl card-hover relative w-full overflow-hidden shadow-lg">
          <img
            src={eventoImpulsionadoUnico?.evento?.banner_evento_url}
            alt={eventoImpulsionadoUnico?.evento?.titulo}
            className="object-cover w-full h-full"
          />
          <div className=" top-4 right-4 md:flex-col absolute flex flex-row gap-2">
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

        <div className="lg:grid-cols-3 grid grid-cols-1 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="card-hover">
              <CardHeader className="min-w-0">
                <CardTitle className="md:text-3xl wrap-break-word w-full min-w-0 text-2xl whitespace-normal">
                  {eventoImpulsionadoUnico?.evento?.titulo}
                </CardTitle>
                <CardDescription className="line-clamp-1 wrap-break-word">
                  {eventoImpulsionadoUnico?.evento?.categoriaEvento.titulo ||
                    "Categoria não especificada"}
                </CardDescription>
              </CardHeader>

              <CardContent>
                {eventoImpulsionadoUnico?.evento?.descricao ? (
                  <p className="line-clamp-4 wrap-break-word text-base leading-relaxed whitespace-pre-wrap">
                    {eventoImpulsionadoUnico?.evento?.descricao}
                  </p>
                ) : (
                  <p className="text-muted-foreground italic">
                    Nenhuma descrição fornecida
                  </p>
                )}
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="text-primary w-5 h-5" />
                  Data e Horário
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="md:grid-cols-2 grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <p className="text-muted-foreground text-xs font-medium">
                      INÍCIO
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="text-muted-foreground w-4 h-4" />
                        <span>
                          {formatarData(
                            eventoImpulsionadoUnico?.evento?.data_hora_inicio ||
                              ""
                          )}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="text-muted-foreground w-4 h-4" />
                        <span>
                          {formatarHora(
                            eventoImpulsionadoUnico?.evento?.data_hora_inicio ||
                              ""
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-muted-foreground text-xs font-medium">
                      TÉRMINO
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="text-muted-foreground w-4 h-4" />
                        <span>
                          {formatarData(
                            eventoImpulsionadoUnico?.evento?.data_hora_fim || ""
                          )}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="text-muted-foreground w-4 h-4" />
                        <span>
                          {formatarHora(
                            eventoImpulsionadoUnico?.evento?.data_hora_fim || ""
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="text-primary w-5 h-5" />
                  Localização
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1 text-xs font-medium">
                    ESTADO
                  </p>
                  <p>{eventoImpulsionadoUnico?.evento?.cidade.estado.nome}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-muted-foreground mb-1 text-xs font-medium">
                    CIDADE
                  </p>
                  <p>{eventoImpulsionadoUnico?.evento?.cidade.nome}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-muted-foreground mb-1 text-xs font-medium">
                    CATEGORIA
                  </p>
                  <p>
                    {eventoImpulsionadoUnico?.evento?.categoriaEvento.titulo}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CardTitle>Informações de Contato</CardTitle>
                <CardDescription>
                  Entre em contato com o organizador
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {eventoImpulsionadoUnico?.evento?.telefone_contato && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    <div className="space-y-0.5">
                      <p className="text-muted-foreground text-xs font-medium">
                        TELEFONE
                      </p>
                      <p className="text-sm">
                        {eventoImpulsionadoUnico?.evento.telefone_contato}
                      </p>
                    </div>
                  </div>
                )}
                {eventoImpulsionadoUnico?.evento?.email_contato && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    <div className="space-y-0.5">
                      <p className="text-muted-foreground text-xs font-medium">
                        EMAIL
                      </p>
                      <p className="text-sm break-all">
                        {eventoImpulsionadoUnico?.evento.email_contato}
                      </p>
                    </div>
                  </div>
                )}
                {eventoImpulsionadoUnico?.evento.instagram && (
                  <div className="flex items-start gap-3">
                    <svg
                      className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    <div className="space-y-0.5">
                      <p className="text-muted-foreground text-xs font-medium">
                        INSTAGRAM
                      </p>
                      <p className="text-sm">
                        {eventoImpulsionadoUnico?.evento.instagram}
                      </p>
                    </div>
                  </div>
                )}
                {!eventoImpulsionadoUnico?.evento?.telefone_contato &&
                  !eventoImpulsionadoUnico?.evento?.email_contato &&
                  !eventoImpulsionadoUnico?.evento?.instagram && (
                    <p className="text-muted-foreground py-4 text-sm italic text-center">
                      Nenhuma informação de contato fornecida
                    </p>
                  )}
              </CardContent>
            </Card>
             <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="text-primary w-5 h-5" />
                  Visualizações
                </CardTitle>
                <CardDescription>Total de acessos ao evento</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-muted/50 flex items-center justify-between p-3 border rounded-lg">
                  <span className="text-sm font-medium">
                    Total de visualizações
                  </span>
                  <span className="text-primary text-2xl font-bold">
                    {eventoImpulsionadoUnico?.evento.acessos}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

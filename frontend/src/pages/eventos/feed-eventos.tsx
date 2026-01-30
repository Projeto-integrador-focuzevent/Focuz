import {
  Calendar,
  DollarSign,
  ListFilterPlus,
  MapPin,
  Search,
  Tag,
  X,
} from "lucide-react";
import React from "react";

import type { CidadeEstado } from "@/@types/cidades";
import type { StatusEventos } from "@/@types/eventos";
import { SelectCategoria } from "@/components/select-categoria";
import { SelectEstadoCidade } from "@/components/select-estado-cidade";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { useEventos } from "@/domains/eventos/hooks/use-eventos";
import Loading from "@/helpers/loading";

import { Feed } from "./feed";

export function FeedEventos({ usuarioId }: { usuarioId?: string }) {
  const [abrirFiltro, setAbriFiltro] = React.useState(false);
  const [pesquisar, setPesquisar] = React.useState("");
  const [pagina, setPagina] = React.useState(1);
  const [statusEvento, setStatusEvento] =
    React.useState<StatusEventos>("todos");
  const [eventoPago, setEventoPago] = React.useState(false);
  const [categoriaId, setCategoriaId] = React.useState("");
  const [cidadeId, setCidadeId] = React.useState<CidadeEstado | null>(null);
  const [temMais, setTemMais] = React.useState(true);

  const itemsPorPagina = 18;

  React.useEffect(() => {
    setPagina(1);
    setTemMais(true);
  }, [pesquisar, eventoPago, statusEvento]);

  React.useEffect(() => {
    if (!temMais) return;

    let esperando = false;

    function scrollInfinito() {
      const scrollElement = document.documentElement || document.body;
      const scroll = scrollElement.scrollTop;
      const altura = scrollElement.scrollHeight - window.innerHeight;

      if (scroll > altura * 0.65 && !esperando) {
        setPagina((pagina) => pagina + 1);
        esperando = true;
        setTimeout(() => (esperando = false), 500);
      }
    }

    window.addEventListener("wheel", scrollInfinito);
    window.addEventListener("scroll", scrollInfinito);

    return () => {
      window.removeEventListener("wheel", scrollInfinito);
      window.removeEventListener("scroll", scrollInfinito);
    };
  }, [temMais]);

  const { data, loading } = useEventos({
    pagina: pagina,
    titulo: pesquisar,
    itemsPorPagina,
    statusEvento,
    usuarioId,
    isPago: eventoPago,
    cidadeId: cidadeId?.id || "",
    categoriaEventoId: categoriaId,
    setTemMais,
  });

  const obterLabelStatusEvento = (status: StatusEventos) => {
    const labels = {
      todos: "Todos",
      futuro: "Próximos",
      passado: "Encerrados",
      agora: "Acontecendo agora",
    };
    return labels[status] || "Todos";
  };

  return (
    <div className="w-full space-y-6">
      {/* Barra de Pesquisa e Filtros */}
      <div className="sm:flex-row sm:items-center flex flex-col items-start justify-between gap-3">
        <div className="sm:w-80 relative w-full">
          <Search className="left-3 top-1/2 text-muted-foreground absolute w-4 h-4 -translate-y-1/2" />
          <Input
            value={pesquisar}
            onChange={({ currentTarget }) => setPesquisar(currentTarget.value)}
            placeholder="Buscar eventos..."
            className="pl-9 h-10"
          />
        </div>

        <Button
          onClick={() => setAbriFiltro((prev) => !prev)}
          variant="outline"
          className="sm:w-auto w-full"
        >
          <ListFilterPlus className="w-4 h-4" />
          <span className="ml-2">Filtros</span>
        </Button>
      </div>

      {/* Chips de Filtros Ativos */}
      <div className="h-5">
        {(statusEvento !== "todos" ||
          eventoPago ||
          categoriaId ||
          cidadeId) && (
          <div className="flex flex-wrap h-5 gap-2">
            {statusEvento !== "todos" && (
              <Badge
                variant={
                  statusEvento === "passado" ? "destructive" : "secondary"
                }
                className="gap-1.5"
              >
                {obterLabelStatusEvento(statusEvento)}
                <button
                  onClick={() => setStatusEvento("todos")}
                  className="ml-1 hover:bg-secondary-foreground/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {eventoPago && (
              <Badge
                variant="secondary"
                className="gap-1.5 bg-green-500/10 text-green-700 hover:bg-green-500/20"
              >
                Eventos pagos
                <button
                  onClick={() => setEventoPago(false)}
                  className="ml-1 hover:bg-green-700/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {categoriaId && (
              <Badge variant="secondary" className="gap-1.5">
                Categoria
                <button
                  onClick={() => setCategoriaId("")}
                  className="ml-1 hover:bg-secondary-foreground/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {cidadeId && (
              <Badge variant="secondary" className="gap-1.5">
                {cidadeId.nome}
                <button
                  onClick={() => setCidadeId(null)}
                  className="ml-1 hover:bg-secondary-foreground/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Sheet de Filtros */}
      <Sheet open={abrirFiltro} onOpenChange={setAbriFiltro}>
        <SheetContent className="sm:max-w-md w-full p-2">
          <SheetHeader className="p-0">
            <SheetTitle className="text-2xl font-semibold">Filtros</SheetTitle>
            <SheetDescription className="text-muted-foreground">
              Refine sua busca por eventos
            </SheetDescription>
          </SheetHeader>

          <Separator className="my-1 mb-3" />

          <div className="flex flex-col h-full space-y-6">
            {/* Status do Evento */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Status do Evento</Label>
              <Select
                value={statusEvento}
                onValueChange={(value) =>
                  setStatusEvento(value as StatusEventos)
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Selecione o status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="futuro">Próximos</SelectItem>
                  <SelectItem value="passado">Encerrados</SelectItem>
                  <SelectItem value="agora">Acontecendo agora</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Evento Pago */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Tipo de Evento</Label>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5">
                  <Label
                    htmlFor="evento-pago"
                    className="text-sm font-medium cursor-pointer"
                  >
                    Eventos Pagos
                  </Label>
                  <p className="text-muted-foreground text-xs">
                    Mostrar apenas eventos com ingresso pago
                  </p>
                </div>
                <Switch
                  id="evento-pago"
                  checked={eventoPago}
                  onCheckedChange={setEventoPago}
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium">
                  Categoria do Evento
                </Label>

                <div className="space-y-2">
                  <SelectCategoria
                    onCategoriaChange={setCategoriaId}
                    className="w-full"
                  />
                  {categoriaId && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCategoriaId("")}
                      className="text-muted-foreground hover:text-destructive w-full"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Remover Categoria
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium">
                  Cidade onde acontece o Evento
                </Label>

                <div className="flex flex-col items-center w-full p-0 rounded-lg">
                  <SelectEstadoCidade
                    onCidadeChange={setCidadeId}
                    className="flex flex-wrap w-full gap-3 p-0 m-0"
                  />

                  {cidadeId && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCidadeId(null)}
                      className="text-muted-foreground hover:text-destructive w-full mt-2"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Remover Cidade
                    </Button>
                  )}
                </div>
              </div>
            </div>
            {/* Botões de Ação */}
            <div className="flex gap-2 pt-4 mt-auto">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setStatusEvento("todos");
                  setEventoPago(false);
                  setCategoriaId("");
                  setCidadeId(null);
                }}
              >
                Limpar
              </Button>
              <Button className="flex-1" onClick={() => setAbriFiltro(false)}>
                Aplicar
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Feed de Eventos */}
      <div className="space-y-4">
        <Feed eventos={data} loading={loading} />
        {loading && (
          <div className="flex justify-center py-8">
            <Loading />
          </div>
        )}
        {!loading && data?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground text-lg font-medium">
              Nenhum evento encontrado
            </p>
            <p className="text-muted-foreground mt-1 text-sm">
              Tente ajustar os filtros ou realizar uma nova busca
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

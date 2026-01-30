import { Calendar, Clock, DollarSign, Rocket, TrendingUp } from "lucide-react";
import React from "react";
import { useParams } from "react-router-dom";

import { BotaoLoading } from "@/components/botao-loading";
import SelectDataHora from "@/components/select-data-hora";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useEventoUnico } from "@/domains/eventos/hooks/use-evento-unico";
import { useBuscarPlanosImpulso } from "@/domains/eventos/impulsos/hook/use-buscar-plano-impulso";
import { useCriarImpulso } from "@/domains/eventos/impulsos/hook/use-criar-impulso";
import Error from "@/helpers/error";
import { formartarData, formatarDataHora } from "@/utils/formatar-data";

const ImpulsionarEventos = () => {
  const [dataHoraSelecionadaInicio, setDataHoraSelecionadaInicio] =
    React.useState<Date | null>(null);
  const [dataHoraSelecionadaFim, setDataHoraSelecionadaFim] =
    React.useState<Date | null>(null);
  const [valorPagar, setValorPagar] = React.useState<number>();
  const [dias, setDias] = React.useState<number>();
  const [impulsoEvento, setImpulsoEvento] = React.useState<{
    url: string;
  } | null>(null);
  const [planoSelecionado, setPlanoSelecionado] = React.useState<string>("");
  const [clicou, setClicou] = React.useState(false);

  const { eventoId } = useParams();
  const { evento } = useEventoUnico({ eventoId: eventoId || "" });
  const { data: dataPlanoImpulso } = useBuscarPlanosImpulso();
  const {
    criarImpulsoFetch,
    data: dataCriarImpulso,
    loading,
    error,
  } = useCriarImpulso();

  // Encontra o plano selecionado
  const planoAtual = planoSelecionado ? dataPlanoImpulso : null;

  React.useEffect(() => {
    if (dataHoraSelecionadaFim && dataHoraSelecionadaInicio && planoAtual) {
      const inicio = new Date(dataHoraSelecionadaInicio || "");
      const fim = new Date(dataHoraSelecionadaFim || "");
      const diferencaMS = fim.getTime() - inicio.getTime();

      const msDia = 1000 * 60 * 60 * 24;
      const dias = Math.ceil(diferencaMS / msDia);
      setDias(dias);

      const planoValor = Number(planoAtual?.valor);
      const valorPagar = dias * planoValor;

      setValorPagar(valorPagar);
      setClicou(false);
    }
  }, [dataHoraSelecionadaInicio, dataHoraSelecionadaFim, planoAtual]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setClicou(true);
    await criarImpulsoFetch(
      eventoId || "",
      planoSelecionado || "",
      String(dataHoraSelecionadaInicio?.toISOString()),
      String(dataHoraSelecionadaFim?.toISOString())
    );
  }

  React.useEffect(() => {
    setImpulsoEvento(dataCriarImpulso);
  }, [dataCriarImpulso]);

  React.useEffect(() => {
    async function redirecionarCheckout() {
      if (impulsoEvento) {
        window.location.href = impulsoEvento.url;
      }
    }

    redirecionarCheckout();
  }, [impulsoEvento]);

  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(valor);
  };

  return (
    <div className="container max-w-4xl px-4 py-8 mx-auto">
      <div className="space-y-6">
        {/* Cabeçalho */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 flex items-center justify-center w-10 h-10 rounded-full">
              <TrendingUp className="text-primary w-5 h-5" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Impulsionar Evento
              </h1>
              <p className="text-muted-foreground">
                Aumente o alcance do seu evento e apareça em destaque
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Card de Plano */}
          <Card className="card-hover">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="text-primary w-5 h-5" />
                Plano de Impulso
              </CardTitle>
              <CardDescription>
                Selecione o plano que melhor se adequa às suas necessidades
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="plano">Plano Selecionado</Label>
                <Select
                  value={planoSelecionado}
                  onValueChange={setPlanoSelecionado}
                >
                  <SelectTrigger id="plano" className="w-full">
                    <SelectValue placeholder="Selecione um plano" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={dataPlanoImpulso?.id || "."}>
                      Plano Único -{" "}
                      {formatarMoeda(Number(dataPlanoImpulso?.valor))} por dia
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {planoSelecionado && (
                <div className="bg-muted/50 p-4 border rounded-lg">
                  <p className="text-muted-foreground text-sm">
                    <strong className="text-foreground">Benefícios:</strong> Seu
                    evento aparecerá em destaque na página inicial e terá
                    prioridade nos resultados de busca.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="text-primary w-5 h-5" />
                Período do Evento
              </CardTitle>
              <CardDescription>
                Analise a data do evento para criar seu impulso
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="bg-muted/40 grid gap-3 p-4 border rounded-lg">
                <div className="sm:grid-cols-2 grid grid-cols-1 gap-3">
                  {/* Início */}
                  <div className="bg-background flex items-start gap-3 p-3 border rounded-lg">
                    <div className="bg-primary/10 h-9 w-9 flex items-center justify-center rounded-full">
                      <Clock className="text-primary w-4 h-4" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-muted-foreground text-xs">Início</p>
                      <p className="text-sm font-semibold leading-tight">
                        {evento?.data_hora_inicio
                          ? formatarDataHora(evento.data_hora_inicio)
                          : "—"}
                      </p>
                    </div>
                  </div>

                  {/* Fim */}
                  <div className="bg-background flex items-start gap-3 p-3 border rounded-lg">
                    <div className="bg-primary/10 h-9 w-9 flex items-center justify-center rounded-full">
                      <Clock className="text-primary w-4 h-4" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-muted-foreground text-xs">Término</p>
                      <p className="text-sm font-semibold leading-tight">
                        {evento?.data_hora_fim
                          ? formatarDataHora(evento.data_hora_fim)
                          : "—"}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Dica/observação */}
                <p className="text-muted-foreground text-xs">
                  Confira se o período do impulso faz sentido com o período real
                  do evento.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Card de Período */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="text-primary w-5 h-5" />
                Período do Impulso
              </CardTitle>
              <CardDescription>
                Defina quando o impulso começará e terminará
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="md:grid-cols-2 grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label>Data e Hora de Início</Label>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="justify-start w-full font-normal text-left"
                        disabled={!planoSelecionado}
                      >
                        <Clock className="w-4 h-4 mr-2" />
                        {dataHoraSelecionadaInicio
                          ? `${dataHoraSelecionadaInicio.toLocaleDateString(
                              "pt-BR"
                            )} ${dataHoraSelecionadaInicio.toLocaleTimeString(
                              "pt-BR",
                              { hour: "2-digit", minute: "2-digit" }
                            )}`
                          : "Selecionar data e hora"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Definir Data e Hora de Início</DialogTitle>
                        <DialogDescription>
                          Selecione quando o impulso começará
                        </DialogDescription>
                      </DialogHeader>
                      <SelectDataHora onChange={setDataHoraSelecionadaInicio} />
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="space-y-2">
                  <Label>Data e Hora de Término</Label>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="justify-start w-full font-normal text-left"
                        disabled={!planoSelecionado}
                      >
                        <Clock className="w-4 h-4 mr-2" />
                        {dataHoraSelecionadaFim
                          ? `${dataHoraSelecionadaFim.toLocaleDateString(
                              "pt-BR"
                            )} ${dataHoraSelecionadaFim.toLocaleTimeString(
                              "pt-BR",
                              { hour: "2-digit", minute: "2-digit" }
                            )}`
                          : "Selecionar data e hora"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>
                          Definir Data e Hora de Término
                        </DialogTitle>
                        <DialogDescription>
                          Selecione quando o impulso terminará
                        </DialogDescription>
                      </DialogHeader>
                      <SelectDataHora onChange={setDataHoraSelecionadaFim} />
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {!planoSelecionado && (
                <p className="text-muted-foreground text-sm text-center">
                  Selecione um plano primeiro para definir o período
                </p>
              )}
            </CardContent>
          </Card>

          {/* Card de Resumo */}
          <Card className="border-primary/20 border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="text-primary w-5 h-5" />
                Resumo do Impulso
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">
                    Duração do impulso
                  </span>
                  <span className="text-sm font-medium">
                    {dias ? `${dias} ${dias === 1 ? "dia" : "dias"}` : "—"}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">
                    Valor por dia
                  </span>
                  <span className="text-sm font-medium">
                    {planoAtual?.valor
                      ? formatarMoeda(Number(planoAtual.valor))
                      : "—"}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold">Total a pagar</span>
                  <span className="text-primary text-xl font-bold">
                    {valorPagar ? formatarMoeda(valorPagar) : "—"}
                  </span>
                </div>
              </div>

              {planoSelecionado && (
                <div className="bg-primary/10 border-primary/20 p-4 border rounded-lg">
                  <p className="text-primary text-sm font-medium text-center">
                    Você será redirecionado para o pagamento após confirmar
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Erro */}
          <div className="min-h-5">
            <Error>{error}</Error>
          </div>

          {/* Botões */}
          <div className="sm:flex-row flex flex-col-reverse justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => window.history.back()}
              className="sm:w-auto w-full"
              disabled={loading}
            >
              Cancelar
            </Button>

            {loading ? (
              <BotaoLoading className="sm:flex-1 w-full">
                Processando impulso...
              </BotaoLoading>
            ) : (
              <Button
                type="submit"
                className="sm:flex-1 w-full"
                disabled={
                  !planoSelecionado ||
                  !dataHoraSelecionadaInicio ||
                  !dataHoraSelecionadaFim ||
                  clicou
                }
              >
                <Rocket className="w-4 h-4 mr-2" />
                Confirmar e Pagar
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ImpulsionarEventos;

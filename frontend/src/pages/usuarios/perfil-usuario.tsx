import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { ptBR } from "date-fns/locale";
import {
  Calendar as IconeCalendario,
  Clock as IconeRelogio,
} from "lucide-react";
import React from "react";

import type { PeriodoFiltroEvento } from "@/@types/eventos";
import { GraficoAcessosEventos } from "@/components/graficos/grafico-acessos-eventos";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUsuario } from "@/contexts/usuario-context";
import { useEventosUsuario } from "@/domains/eventos/hooks/use-eventos-usuario";
import Head from "@/helpers/head";
import { useClock } from "@/hooks/useClock";
import { abreviarNumero } from "@/utils/abreviar-numero";
import { formartarData } from "@/utils/formatar-data";
import { obterIniciais } from "@/utils/obter-iniciais";

export function PerfilUsuario() {
  const { data } = useUsuario();
  const horarioAtual = useClock();
  const [periodo, setPeriodo] =
    React.useState<PeriodoFiltroEvento>("todo_periodo");

  const obterPeriodoDia = () => {
    const hora = horarioAtual.getHours();
    if (hora < 12) return "Bom dia";
    if (hora < 18) return "Boa tarde";
    return "Boa noite";
  };

  const formatarData = () => {
    return horarioAtual.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  const { evento } = useEventosUsuario({
    maisAcessados: 8,
    periodo,
  });

  const eventosUsuario = useEventosUsuario({});

  const totalEventos = eventosUsuario.evento?.length || 0;

  return (
    <div className="lg:grid-cols-3 grid w-full grid-cols-1 gap-4">
      <Head title="Perfil" />
      <Card className="card-hover flex flex-col">
        <CardHeader className=" pb-4">
          <div className=" flex flex-col items-center justify-center gap-4">
            <Avatar className="border-border w-30 h-30 overflow-hidden border-2 rounded-full shadow-sm">
              <AvatarImage
                src={data?.foto_url}
                alt={data?.nome}
                className="w-30 h-30 object-cover"
              />
              <AvatarFallback className="bg-linear-to-br from-primary/20 to-primary/10 text-primary flex items-center justify-center w-full h-full text-lg font-semibold">
                {obterIniciais(data?.nome)}
              </AvatarFallback>
            </Avatar>

            <div className=" flex flex-col flex-1 min-w-0 gap-1">
              <h2 className="text-xl font-semibold tracking-tight">
                {data?.nome || "Usuário"}
              </h2>
              {data?.email && (
                <p className="text-muted-foreground text-sm truncate">
                  {data.email}
                </p>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="mt-auto">
          <div className=" flex flex-col gap-3">
            <div className="text-muted-foreground flex items-center gap-2 text-sm">
              <IconeCalendario className="shrink-0 w-4 h-4" />
              <span>Membro desde {formartarData(data?.criado_em || "")}</span>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t">
              <div className="flex items-center gap-2">
                <div className="min-w-10 bg-primary/10 flex items-center justify-center h-10 px-2 rounded-full">
                  <span className="text-primary tabular-nums text-sm font-bold">
                    {abreviarNumero(totalEventos)}
                  </span>
                </div>
                <span className="text-sm font-medium">
                  {totalEventos === 1 ? "Evento criado" : "Eventos criados"}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="card-hover flex flex-col">
        <CardHeader className="flex flex-col items-center justify-center flex-1 pb-6 space-y-3">
          <div className="text-muted-foreground flex items-center gap-2 text-xs">
            <IconeRelogio className="h-3.5 w-3.5" />
            <span className="capitalize">{formatarData()}</span>
          </div>

          <div className="lg:text-5xl tabular-nums font-mono text-4xl font-bold tracking-tight">
            {horarioAtual.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </div>

          <p className="text-muted-foreground text-sm font-medium text-center">
            {obterPeriodoDia()}, {data?.nome?.split(" ")[0] || "visitante"}!
          </p>
        </CardHeader>
      </Card>
      <Card className="card-hover flex flex-col">
        <CardContent className="flex items-center justify-center =pb-4">
          <Calendar
            mode="single"
            locale={ptBR}
            selected={new Date()}
            disabled={false}
            className="min-h-90"
            classNames={{
              table: "w-full border-collapse space-y-1",
              head_row: "flex",
              head_cell:
                "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
              row: "flex w-full mt-2",
              cell: "h-9 w-9 text-center text-sm p-0 relative",
              day: "h-9 w-9 p-0 font-normal rounded-md",
              day_selected: "bg-transparent",
              day_today:
                "bg-orange-500 text-white font-bold hover:bg-orange-500",
              day_outside: "text-muted-foreground opacity-30",
              day_disabled: "text-muted-foreground opacity-50",
              day_hidden: "invisible",
            }}
          />
        </CardContent>
      </Card>
      <Card className="lg:col-span-3 col-span-1 p-5 @container/card card-hover">
        <CardHeader className="mb-3">
          <CardTitle>Eventos mais acessados</CardTitle>
          <CardDescription>
            <span className="hidden @[540px]/card:block">
              Total nos últimos 3 meses ou todo periodo
            </span>
            <span className="@[540px]/card:hidden">Last 3 months</span>
          </CardDescription>
          <CardAction>
            <Select
              value={periodo}
              onValueChange={(value) =>
                setPeriodo(value as PeriodoFiltroEvento)
              }
            >
              <SelectTrigger
                className=" flex w-40 truncate"
                size="sm"
                aria-label="Select a value"
              >
                <SelectValue placeholder="Last 3 months" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="todo_periodo" className="rounded-lg">
                  Todo período
                </SelectItem>

                <SelectItem value="ultima_semana" className="rounded-lg">
                  Última semana
                </SelectItem>

                <SelectItem value="ultimo_mes" className="rounded-lg">
                  Último mês
                </SelectItem>

                <SelectItem value="ultimos_2_meses" className="rounded-lg">
                  Últimos 2 meses
                </SelectItem>

                <SelectItem value="ultimos_3_meses" className="rounded-lg">
                  Últimos 3 meses
                </SelectItem>
              </SelectContent>
            </Select>
          </CardAction>
        </CardHeader>
        <CardContent>
          <GraficoAcessosEventos eventos={evento || []} />
        </CardContent>
      </Card>
    </div>
  );
}

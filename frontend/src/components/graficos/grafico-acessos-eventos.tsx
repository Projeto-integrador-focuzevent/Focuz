import { Bar, BarChart, XAxis, YAxis } from "recharts";

import type { Evento } from "@/@types/eventos";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface PropsGraficoAcessosEventos {
  eventos: Evento[];
}

const chartConfig = {
  acessos: {
    label: "Acessos",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function GraficoAcessosEventos({ eventos }: PropsGraficoAcessosEventos) {
  const eventosFormatados = eventos.map((evento) => ({
    ...evento,
    tituloOriginal: evento.titulo,
    titulo:
      evento.titulo.length > 20
        ? evento.titulo.substring(0, 20) + "..."
        : evento.titulo,
  }));


  const numEventos = eventosFormatados.length;
  const alturaMinimaPorBarra = 80; 
  const alturaCalculada = Math.max(
    numEventos * alturaMinimaPorBarra,
    300 
  );


  const barSize = 55;

  return (
    <div
      className="bg-card w-full rounded-lg"
      style={{ height: `${alturaCalculada}px` }}
    >
      <ChartContainer config={chartConfig} className="w-full h-full p-4">
        <BarChart
          data={eventosFormatados}
          layout="vertical"
          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        >
          <XAxis
            type="number"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            type="category"
            dataKey="titulo"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            width={150}
            tick={{ fontSize: 12 }}
            interval={0}
          />
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                labelFormatter={(_, payload) => {
                  const titulo =
                    payload?.[0]?.payload?.tituloOriginal ||
                    payload?.[0]?.payload?.titulo;
                  return (
                    <div className="max-w-xs">
                      <p className="wrap-break-word font-semibold">{titulo}</p>
                    </div>
                  );
                }}
              />
            }
          />

          <Bar
            dataKey="acessos"
            fill="var(--color-acessos)"
            radius={[0, 6, 6, 0]}
            barSize={barSize}
          />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

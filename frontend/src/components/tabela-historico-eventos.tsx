import React from "react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useBuscarImpulsosUsuario } from "@/domains/usuarios/hooks/use-buscar-impulsos-usuario";
import { cn } from "@/lib/utils";
import { formartarData, formatarDataHora } from "@/utils/formatar-data";

/* ================= UTILIDADES ================= */

function formatarMoedaBRL(valor: unknown) {
  const n = typeof valor === "number" ? valor : Number(valor);
  if (Number.isNaN(n)) return "—";
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function badgeStatusPagamento(status: string) {
  const s = (status || "").toLowerCase();
  if (s.includes("pago") || s.includes("aprov")) return "success";
  if (s.includes("pend") || s.includes("aguard")) return "warning";
  if (s.includes("cancel") || s.includes("reprov") || s.includes("falh"))
    return "destructive";
  return "secondary";
}

function situacaoPorDataFim(dataFim?: unknown) {
  if (!dataFim) return { label: "—", variant: "secondary" as const };

  const fim = new Date(String(dataFim));
  if (Number.isNaN(fim.getTime()))
    return { label: "—", variant: "secondary" as const };

  return fim.getTime() >= Date.now()
    ? { label: "Ativo", variant: "success" as const }
    : { label: "Expirado", variant: "destructive" as const };
}

function BadgeSituacao({
  label,
  variant,
}: {
  label: string;
  variant: "success" | "destructive" | "secondary";
}) {
  return (
    <Badge
      variant={variant as any}
      className={cn(
        "flex h-6 w-[90px] items-center justify-center px-0 text-xs font-medium",
        variant === "success" &&
          "bg-emerald-600 text-white hover:bg-emerald-600/90",
        variant === "destructive" && "bg-red-600 text-white hover:bg-red-600/90"
      )}
    >
      {label}
    </Badge>
  );
}

/* ================= COMPONENTE ================= */

export function TabelaHistoricoEvento() {
  const [pagina, setPagina] = React.useState(1);
  const [itensPorPagina, setItensPorPagina] = React.useState(10);
  const [temMais, setTemMais] = React.useState(true);

  const { impulsos, paginaAtual, totalPaginas, loading } =
    useBuscarImpulsosUsuario({
      pagina,
      itemsPorPagina: itensPorPagina,
      setTemMais,
    });

  function irParaPagina(novaPagina: number) {
    if (novaPagina < 1 || novaPagina > totalPaginas) return;
    setPagina(novaPagina);
  }

  const inicio = (paginaAtual - 1) * itensPorPagina + 1;
  const fim = Math.min(
    paginaAtual * itensPorPagina,
    inicio - 1 + impulsos.length
  );

  const TOTAL_COLS = 8;

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <div className="sm:flex-row sm:items-center sm:justify-between flex flex-col gap-3">
          <div>
            <CardTitle>Histórico de impulsos</CardTitle>
            <CardDescription>
              Acompanhe status, valores e vigência dos impulsos.
            </CardDescription>
          </div>

          <select
            value={itensPorPagina}
            onChange={(e) => {
              setPagina(1);
              setItensPorPagina(Number(e.target.value));
            }}
            className="h-9 bg-background px-3 text-sm border rounded-md outline-none"
          >
            <option value={10}>10</option>
            <option value={30}>30</option>
            <option value={50}>50</option>
          </select>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="rounded-xl overflow-hidden border">
          <Table>
            <TableCaption className="sr-only">
              Histórico de impulsos
            </TableCaption>

            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead className="w-[28%]">Evento</TableHead>
                <TableHead>Pagamento</TableHead>
                <TableHead>Método</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead className="text-right">Início</TableHead>
                <TableHead className="text-right">Fim</TableHead>
                <TableHead>Situação</TableHead>
                <TableHead className="text-right">Criado em</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading &&
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: TOTAL_COLS }).map((__, j) => (
                      <TableCell key={j}>
                        <Skeleton className="w-full h-4" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}

              {!loading && impulsos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={TOTAL_COLS} className="py-10 text-center">
                    Nenhum registro encontrado
                  </TableCell>
                </TableRow>
              )}

              {!loading &&
                impulsos.map((impulso) => {
                  const situacao = situacaoPorDataFim(impulso.data_hora_fim);

                  return (
                    <TableRow key={impulso.id} className="hover:bg-muted/40">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableCell className=" font-medium truncate">
                            <Link
                              to={`/eventos/impulsionado/unico/${impulso.id}/evento/${impulso.evento.id}/info`}
                              className="hover:underline"
                            >
                              {impulso.evento.titulo}
                            </Link>
                          </TableCell>
                        </TooltipTrigger>
                        <TooltipContent>{impulso.evento.titulo}</TooltipContent>
                      </Tooltip>

                      <TableCell>
                        <Badge
                          variant={
                            badgeStatusPagamento(
                              impulso.status_pagamento
                            ) as any
                          }
                        >
                          {impulso.status_pagamento}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-muted-foreground">
                        {impulso.metodo_pagamento}
                      </TableCell>

                      <TableCell className="tabular-nums text-right">
                        {formatarMoedaBRL(impulso.valor_total)}
                      </TableCell>

                      <TableCell className="text-muted-foreground text-right">
                        {formatarDataHora(impulso.data_hora_inicio)}
                      </TableCell>

                      <TableCell className="text-muted-foreground text-right">
                        {formatarDataHora(impulso.data_hora_fim)}
                      </TableCell>

                      <TableCell>
                        <BadgeSituacao
                          label={situacao.label}
                          variant={situacao.variant}
                        />
                      </TableCell>

                      <TableCell className="text-muted-foreground text-right">
                        {formartarData(impulso.criado_em)}
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => irParaPagina(paginaAtual - 1)}
                  className={cn(paginaAtual <= 1 && "opacity-50")}
                />
              </PaginationItem>

              {Array.from({ length: totalPaginas })
                .slice(0, 5)
                .map((_, i) => {
                  const p = i + 1;
                  return (
                    <PaginationItem key={p}>
                      <PaginationLink
                        isActive={p === paginaAtual}
                        onClick={() => irParaPagina(p)}
                      >
                        {p}
                      </PaginationLink>
                    </PaginationItem>
                  );
                })}

              <PaginationItem>
                <PaginationNext
                  onClick={() => irParaPagina(paginaAtual + 1)}
                  className={cn(paginaAtual >= totalPaginas && "opacity-50")}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </CardContent>
    </Card>
  );
}

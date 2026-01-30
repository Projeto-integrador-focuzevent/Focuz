import { Check, ChevronsUpDown } from "lucide-react";
import * as React from "react";

import type { Cidade, CidadeEstado } from "@/@types/cidades";
import type { Estado } from "@/@types/estados";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useBuscarCidadesPorEstado } from "@/domains/cidades/hooks/use-buscar-cidades-por-estado";
import { useBuscarEstados } from "@/domains/estados/hooks/use-buscar-estados";
import { cn } from "@/lib/utils";

interface SelectEstadoCidadeProps {
  onCidadeChange: React.Dispatch<React.SetStateAction<CidadeEstado | null>>;
  className?: string;
  estadoSelecionadoId?: string;
  cidadeSelecionadaId?: string;
}

export function SelectEstadoCidade({
  onCidadeChange,
  className,
  estadoSelecionadoId,
  cidadeSelecionadaId,
}: SelectEstadoCidadeProps) {
  const [openEstado, setOpenEstado] = React.useState(false);
  const [openCidade, setOpenCidade] = React.useState(false);
  const [selectedEstadoId, setSelectedEstadoId] = React.useState(
    estadoSelecionadoId || ""
  );
  const [selectedEstado, setSelectedEstado] = React.useState<Estado | null>(
    null
  );
  const [selectedCidadeId, setSelectedCidadeId] = React.useState(
    cidadeSelecionadaId || ""
  );

  const { estados } = useBuscarEstados();
  const { cidades } = useBuscarCidadesPorEstado(selectedEstadoId);

  React.useEffect(() => {
    if (estadoSelecionadoId) {
      setSelectedEstadoId(estadoSelecionadoId);
      const estado = estados?.find((e) => e.id === estadoSelecionadoId);
      if (estado) {
        setSelectedEstado({
          id: estado.id,
          uf: estado.uf,
          nome: estado.nome,
        });
      }
    }
  }, [estadoSelecionadoId, estados]);

  React.useEffect(() => {
    if (cidadeSelecionadaId) {
      setSelectedCidadeId(cidadeSelecionadaId);
    }
  }, [cidadeSelecionadaId]);

  React.useEffect(() => {
    setSelectedCidadeId("");
    if (onCidadeChange) {
      onCidadeChange(null);
    }
  }, [selectedEstadoId, onCidadeChange]);

  const handleCidadeSelect = ({ id, nome, estado_id }: Cidade) => {
    setSelectedCidadeId(id);
    setOpenCidade(false);
    if (onCidadeChange && selectedEstado) {
      onCidadeChange({
        id,
        nome,
        estado_id,
        estado: selectedEstado,
      });
    }
  };

  return (
    <div className={cn("flex gap-0  m-0 p-0", className)}>
      <Popover open={openEstado} onOpenChange={setOpenEstado}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={openEstado}
            className="justify-between w-full"
          >
            {selectedEstadoId
              ? estados?.find((estado) => estado.id === selectedEstadoId)?.nome
              : "Selecione o estado..."}
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-50 p-0">
          <Command>
            <CommandInput placeholder="Buscar estado..." className="h-9" />
            <CommandList>
              <CommandEmpty>Nenhum estado encontrado.</CommandEmpty>
              <CommandGroup>
                {estados?.map((estado) => (
                  <CommandItem
                    key={estado.id}
                    value={estado.nome}
                    onSelect={() => {
                      setSelectedEstadoId(
                        estado.id === selectedEstadoId ? "" : estado.id
                      );
                      setSelectedEstado({
                        id: estado.id,
                        uf: estado.uf,
                        nome: estado.nome,
                      });
                      setOpenEstado(false);
                    }}
                  >
                    {estado.nome}
                    <Check
                      className={cn(
                        "ml-auto",
                        selectedEstadoId === estado.id
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* Select Cidade */}
      <Popover open={openCidade} onOpenChange={setOpenCidade}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={openCidade}
            className="justify-between w-full"
            disabled={!selectedEstadoId}
          >
            {selectedCidadeId
              ? cidades?.find((cidade) => cidade.id === selectedCidadeId)?.nome
              : "Selecione a cidade..."}
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-50 p-0">
          <Command>
            <CommandInput placeholder="Buscar cidade..." className="h-9" />
            <CommandList>
              <CommandEmpty>Nenhuma cidade encontrada.</CommandEmpty>
              <CommandGroup>
                {cidades?.map((cidade) => (
                  <CommandItem
                    key={cidade.id}
                    value={cidade.nome}
                    onSelect={() =>
                      handleCidadeSelect({
                        id: cidade.id,
                        nome: cidade.nome,
                        estado_id: cidade.estado_id,
                      })
                    }
                  >
                    {cidade.nome}
                    <Check
                      className={cn(
                        "ml-auto",
                        selectedCidadeId === cidade.id
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

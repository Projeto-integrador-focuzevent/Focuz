import { Check, ChevronsUpDown } from "lucide-react";
import * as React from "react";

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
import { useBuscarCategorias } from "@/domains/categorias/hooks/use-buscar-categorias";
import { cn } from "@/lib/utils";

interface SelectCategoriaProps {
  onCategoriaChange: (categoriaId: string) => void;
  className?: string;
  categoriaSelecionadaId?: string;
}

export function SelectCategoria({
  onCategoriaChange,
  className,
  categoriaSelecionadaId,
}: SelectCategoriaProps) {
  const [openCategoria, setOpenCategoria] = React.useState(false);
  const [selectedCategoriaId, setSelectedCategoriaId] = React.useState(
    categoriaSelecionadaId || ""
  );

  const { categorias } = useBuscarCategorias();

  React.useEffect(() => {
    if (categoriaSelecionadaId) {
      setSelectedCategoriaId(categoriaSelecionadaId);
    }
  }, [categoriaSelecionadaId]);

  const handleCategoriaSelect = (categoriaId: string) => {
    setSelectedCategoriaId(categoriaId);
    setOpenCategoria(false);
    if (onCategoriaChange) {
      onCategoriaChange(categoriaId);
    }
  };

  return (
    <div className={className}>
      <Popover open={openCategoria} onOpenChange={setOpenCategoria}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={openCategoria}
            className="justify-between w-full"
          >
            {selectedCategoriaId
              ? categorias?.find(
                  (categoria) => categoria.id === selectedCategoriaId
                )?.titulo
              : "Selecione a categoria..."}
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-50 p-0">
          <Command>
            <CommandInput placeholder="Buscar categoria..." className="h-9" />
            <CommandList>
              <CommandEmpty>Nenhuma categoria encontrada.</CommandEmpty>
              <CommandGroup>
                {categorias?.map((categoria) => (
                  <CommandItem
                    key={categoria.id}
                    value={categoria.titulo}
                    onSelect={() => handleCategoriaSelect(categoria.id)}
                  >
                    {categoria.titulo}
                    <Check
                      className={cn(
                        "ml-auto",
                        selectedCategoriaId === categoria.id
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

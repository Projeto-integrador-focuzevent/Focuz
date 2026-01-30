import { Loader2Icon } from "lucide-react";
import React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BotaoLoadingProps {
  children?: React.ReactNode;
  className?: string;
}

export function BotaoLoading({ children, className }: BotaoLoadingProps) {
  return (
    <Button disabled className={cn("gap-2", className)}>
      <Loader2Icon className="animate-spin" />
      {children ?? "Carregando..."}
    </Button>
  );
}

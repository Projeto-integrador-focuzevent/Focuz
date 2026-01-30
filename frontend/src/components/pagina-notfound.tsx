import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { AvancarButton } from "./avancar-button";
import { VoltarButton } from "./voltar-button";

const PaginaNotFound = () => {
  return (
    <section className="bg-mued flex flex-col min-h-screen p-4">
      <div className="flex justify-between">
        <VoltarButton />
        <AvancarButton />
      </div>
      <div className="flex items-center justify-center flex-1">
        <div className="space-y-6 text-center">
          <h1 className="text-primary text-8xl font-bold">404</h1>
          <h2 className="text-foreground text-2xl font-semibold">
            Página não encontrada
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            A página que você está procurando não existe ou foi removida.
          </p>

          <Button asChild variant="default" size="lg">
            <Link to="/">Voltar para a INÍCIO</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PaginaNotFound;

import { LogoFocuz } from "@/components/logo-focuz";
import { ModeToggle } from "@/components/mode-toggle";
import { NovaSenhaForm } from "@/components/nova-senha-form";
import { VoltarButton } from "@/components/voltar-button";
import ImagemRedefinirSenha from "@/svgs/imagem-redefinir-senha";

export function PaginaNovaSenha() {
  return (
    <div className="min-h-svh lg:grid-cols-2 grid">
      <div className="md:p-10 flex flex-col gap-4 p-6">
        <div className="md:justify-between flex justify-center gap-2">
          <LogoFocuz />
          <ModeToggle />
        </div>
        <div className="flex flex-col items-center justify-center flex-1">
          <div className="w-full">
            <VoltarButton />
          </div>
          <div className="w-full max-w-xs">
            <NovaSenhaForm />
          </div>
        </div>
      </div>
      <div className="bg-muted lg:block relative hidden">
        <ImagemRedefinirSenha />
      </div>
    </div>
  );
}

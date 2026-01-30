import { LogoFocuz } from "@/components/logo-focuz";
import { ModeToggle } from "@/components/mode-toggle";
import { SignupForm } from "@/components/signup-form";
import ImagemSignup from "@/svgs/imagem-signup";

export default function PaginaSignup() {
  return (
    <div className="min-h-svh lg:grid-cols-2 grid">
      <div className="md:p-10 flex flex-col gap-4 p-6">
        <div className="md:justify-between flex justify-center gap-2">
          <ModeToggle />
          <LogoFocuz />
        </div>
        <div className="flex items-center justify-center flex-1">
          <div className="w-full max-w-xs">
            <SignupForm />
          </div>
        </div>
      </div>
      <div className="bg-muted lg:block row-1 relative hidden">
        <ImagemSignup />
      </div>
    </div>
  );
}

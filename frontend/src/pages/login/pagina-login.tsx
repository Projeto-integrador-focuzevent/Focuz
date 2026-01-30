import { LoginForm } from "@/components/login-form";
import { LogoFocuz } from "@/components/logo-focuz";
import { ModeToggle } from "@/components/mode-toggle";
import ImagemLogin from "@/svgs/imagem-login";

export default function PaginaLogin() {
  return (
    <div className="min-h-svh lg:grid-cols-2 grid">
      <div className="md:p-10 flex flex-col gap-4 p-6">
        <div className="md:justify-between flex justify-center gap-2">
          <LogoFocuz />
          <ModeToggle />
        </div>
        <div className="flex items-center justify-center flex-1">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="bg-muted lg:block relative hidden">
        <ImagemLogin />
      </div>
    </div>
  );
}

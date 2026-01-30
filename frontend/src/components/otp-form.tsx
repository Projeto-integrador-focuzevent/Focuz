import { GalleryVerticalEnd } from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import Error from "@/helpers/error";
import { cn } from "@/lib/utils";

export function OTPForm({ className, ...props }: React.ComponentProps<"div">) {
  const [codigo, setCodigo] = React.useState("");
  const [errorCodigo, setErrorCodigo] = React.useState<string | null>(null);

  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (codigo.length !== 6) {
      setErrorCodigo("Código incompleto");
      return;
    }
    setErrorCodigo(null);

    sessionStorage.setItem("codigoRecuperacao", codigo);
    navigate(`/auth/recuperar/novasenha`);
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <a
              href="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="size-8 flex items-center justify-center rounded-md">
                <GalleryVerticalEnd className="size-6" />
              </div>
              <span className="sr-only">Focuz.</span>
            </a>
            <h1 className="text-xl font-bold">
              Digite o código de verificação
            </h1>
            <FieldDescription>
              Enviamos um código de 6 dígitos para o seu endereço de e-mail
            </FieldDescription>
          </div>

          <Field>
            <FieldLabel htmlFor="otp" className="sr-only">
              Código de verificação
            </FieldLabel>

            <InputOTP
              maxLength={6}
              id="otp"
              required
              containerClassName="gap-4"
              value={codigo}
              onChange={setCodigo}
            >
              <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:h-16 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:text-xl">
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
              </InputOTPGroup>

              <InputOTPSeparator />

              <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:h-16 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:text-xl">
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>

            <FieldDescription className="text-center">
              Não recebeu o código? <Link to={"/auth/recuperar"}>Reenviar</Link>
            </FieldDescription>
          </Field>

          <Field>
            <Button type="submit">Verificar</Button>
            <Button
              variant={"outline"}
              onClick={() => {
                navigate("/auth/login");
                sessionStorage.removeItem("emailRecuperacao");
                sessionStorage.removeItem("codigoRecuperacao");
              }}
            >
              Cancelar
            </Button>
          </Field>

          <Field>
            <Error>{errorCodigo}</Error>
          </Field>
        </FieldGroup>
      </form>

      <FieldDescription className="px-6 text-center">
        Ao clicar em continuar, você concorda com nossos{" "}
        <a href="#">Termos de Serviço</a> e{" "}
        <a href="#">Política de Privacidade</a>.
      </FieldDescription>
    </div>
  );
}

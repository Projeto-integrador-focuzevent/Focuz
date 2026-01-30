import React from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useUsuario } from "@/contexts/usuario-context";
import Error from "@/helpers/error";
import useForm from "@/hooks/use-form";
import { cn } from "@/lib/utils";

import { BotaoLoading } from "./botao-loading";
import { InputMostrarSenha } from "./input-mostrar-senha";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const email = useForm("email");
  const senha = useForm("obrigatorio");

  const { usuarioLogin, error, loading } = useUsuario();

  function handleClick() {
    if (email.validate() && senha.validate()) {
      usuarioLogin({ email: email.value, senha: senha.value });
    }
  }

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Faça login na sua conta</h1>
          <p className="text-muted-foreground text-balance text-sm">
            Digite seu e-mail abaixo para entrar na sua conta
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">E-mail</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="seu@exemplo.com"
            value={email.value}
            onChange={({ currentTarget }) =>
              email.setValue(currentTarget.value)
            }
            onBlur={email.onBlur}
          />
          <Error>{email.error}</Error>
        </Field>
        <Field>
          <InputMostrarSenha
            label="Senha"
            id="password"
            value={senha.value}
            onChange={({ currentTarget }) =>
              senha.setValue(currentTarget.value)
            }
            onBlur={senha.onBlur}
          />
          <div className="flex items-center">
            <Link
              to={"/auth/recuperar"}
              className="underline-offset-4 hover:underline ml-auto text-sm"
            >
              {" "}
              Esqueceu sua senha?
            </Link>
          </div>
          <Error>{senha.error}</Error>
        </Field>
        <Field>
          {loading ? (
            <BotaoLoading />
          ) : (
            <Button type="submit" onClick={handleClick}>
              Entrar
            </Button>
          )}
        </Field>
        <FieldDescription>
          <Error> {error} </Error>
        </FieldDescription>
        <Field>
          <FieldDescription className="text-center">
            Não tem uma conta?{" "}
            <Link className="underline-offset-4 underline" to={"/auth/signup"}>
              Cadastre-se
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}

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
import { useRegistrarUsuario } from "@/domains/usuarios/hooks/use-registrar-usuario";
import Error from "@/helpers/error";
import useForm from "@/hooks/use-form";
import { cn } from "@/lib/utils";

import { BotaoLoading } from "./botao-loading";
import { InputMostrarSenha } from "./input-mostrar-senha";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const { registrarUsuarioFetch, loading, error } = useRegistrarUsuario();
  const { usuarioLogin } = useUsuario();
  const [errorSegundaSenha, setErrorSegundaSenha] = React.useState("");
  const nomeForm = useForm("obrigatorio");
  const emailForm = useForm("email");
  const senhaForm = useForm("senha");
  const segundaSenha = useForm("obrigatorio");

  async function handleRegistrar() {
    const validarCampos =
      nomeForm.validate() &&
      emailForm.validate() &&
      senhaForm.validate() &&
      segundaSenha.validate();
    const validarSegundaSenha = senhaForm.value === segundaSenha.value;

    if (!validarSegundaSenha) {
      setErrorSegundaSenha("As senhas não coincidem");
      return;
    }

    if (validarCampos) {
      await registrarUsuarioFetch(
        nomeForm.value,
        emailForm.value,
        senhaForm.value
      );

      usuarioLogin({ email: emailForm.value, senha: senhaForm.value });
    }
  }

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      {...props}
      onSubmit={(event) => event.preventDefault()}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Crie sua conta</h1>
          <p className="text-muted-foreground text-balance text-sm">
            Preencha o formulário abaixo para criar sua conta
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="name">Nome completo</FieldLabel>
          <Input
            id="name"
            type="text"
            placeholder="João Silva"
            required
            value={nomeForm.value}
            onChange={nomeForm.onChange}
            onBlur={nomeForm.onBlur}
          />
          <FieldDescription>
            <Error>{nomeForm.error}</Error>
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="email">E-mail</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="seu@exemplo.com"
            required
            value={emailForm.value}
            onChange={emailForm.onChange}
            onBlur={emailForm.onBlur}
          />
          <FieldDescription>
            <Error>{emailForm.error}</Error>
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Senha</FieldLabel>
          <InputMostrarSenha
            id="password"
            required
            value={senhaForm.value}
            onChange={senhaForm.onChange}
            onBlur={senhaForm.onBlur}
          />
          <FieldDescription>
            <Error>{senhaForm.error}</Error>
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="confirm-password">Confirmar senha</FieldLabel>
          <Input
            id="confirm-password"
            type="password"
            required
            value={segundaSenha.value}
            onChange={segundaSenha.onChange}
            onBlur={segundaSenha.onBlur}
          />
          <FieldDescription>Por favor, confirme sua senha.</FieldDescription>
          <FieldDescription>
            <Error>{segundaSenha.error || errorSegundaSenha}</Error>
          </FieldDescription>
        </Field>
        <Field>
          {loading ? (
            <BotaoLoading>Registrando...</BotaoLoading>
          ) : (
            <Button onClick={handleRegistrar}>Criar conta</Button>
          )}
        </Field>

        <Field>
          <FieldDescription className="px-6 text-center">
            Já tem uma conta?
            <Link
              className="underline-offset-4 p-1 underline"
              to={"/auth/login"}
            >
              Entrar
            </Link>
          </FieldDescription>
          <FieldDescription>
            <Error>{error}</Error>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}

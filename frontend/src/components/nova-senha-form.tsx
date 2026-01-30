import React from "react";
import { useNavigate } from "react-router-dom";

import { BotaoLoading } from "@/components/botao-loading";
import { InputMostrarSenha } from "@/components/input-mostrar-senha";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { useRedefinirSenha } from "@/domains/auth/hook/use-redefinir-senha";
import Error from "@/helpers/error";
import useForm from "@/hooks/use-form";
import { cn } from "@/lib/utils";

export function NovaSenhaForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const novaSenha = useForm("senha");
  const confirmarSenha = useForm("obrigatorio");
  // const [loading, setLoading] = React.useState(false);
  const [erro, setErro] = React.useState("");

  const email = sessionStorage.getItem("emailRecuperacao");
  const codigo = sessionStorage.getItem("codigoRecuperacao");

  const navigate = useNavigate();

  const { redefinirSenhaFetch, error, loading } = useRedefinirSenha();

  const handleSubmit = async () => {
    const senhaValida = novaSenha.validate();
    const confirmacaoValida = confirmarSenha.validate();

    if (!senhaValida || !confirmacaoValida) return;

    if (novaSenha.value !== confirmarSenha.value) {
      setErro("As senhas não coincidem");
      return;
    }
    if (!email || !codigo) {
      setErro("O codigo ou email não foram definidos, volte e refaça.");
      return;
    }
    setErro("");

    const response = await redefinirSenhaFetch(email, codigo, novaSenha.value);

    console.log(error, response?.error);
    if (response?.error) return;

    sessionStorage.removeItem("emailRecuperacao");
    sessionStorage.removeItem("codigoRecuperacao");

    navigate("/auth/login");
  };

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Criar Nova Senha</h1>
          <p className="text-balance text-muted-foreground text-sm">
            Digite sua nova senha para recuperar o acesso à sua conta
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="novasenha">Nova Senha</FieldLabel>
          <InputMostrarSenha
            id="novasenha"
            placeholder="Digite sua nova senha"
            value={novaSenha.value}
            onChange={({ currentTarget }) =>
              novaSenha.setValue(currentTarget.value)
            }
            onBlur={novaSenha.onBlur}
          />
          <Error>{novaSenha.error}</Error>
        </Field>

        <Field>
          <FieldLabel htmlFor="confirmarsenha">Confirmar Senha</FieldLabel>
          <InputMostrarSenha
            id="confirmarsenha"
            placeholder="Digite a senha novamente"
            value={confirmarSenha.value}
            onChange={({ currentTarget }) =>
              confirmarSenha.setValue(currentTarget.value)
            }
            onBlur={confirmarSenha.onBlur}
          />
          <Error>{confirmarSenha.error}</Error>
        </Field>

        <FieldDescription>
          <Error>{erro}</Error>
        </FieldDescription>
        <Field>
          {loading ? (
            <BotaoLoading>Redefinindo senha...</BotaoLoading>
          ) : (
            <Button type="submit" onClick={handleSubmit}>
              Redefinir Senha
            </Button>
          )}
        </Field>
        <FieldDescription>
          <Error>{error}</Error>
        </FieldDescription>

        <Field>
          <FieldDescription className="text-center">
            Lembrou sua senha?{" "}
            <button
              type="button"
              onClick={() => {
                navigate("/auth/login");
                sessionStorage.removeItem("emailRecuperacao");
                sessionStorage.removeItem("codigoRecuperacao");
              }}
              className="underline-offset-4 underline"
            >
              Voltar ao login
            </button>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}

import { KeyRound, Mail } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

import { BotaoLoading } from "@/components/botao-loading";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRecuperarSenha } from "@/domains/auth/hook/use-recuperar-senha";
import Error from "@/helpers/error";
import useForm from "@/hooks/use-form";

export function PaginaRecuperarSenha() {
  const emailForm = useForm("email");
  const { recuperarSenhaFetch, loading, error } = useRecuperarSenha();
  const navigate = useNavigate();

  async function handleRecuperarSenha() {
    if (!emailForm.validate()) return;

    const response = await recuperarSenhaFetch(emailForm.value);
    if (!response?.error) {
      navigate("/auth/recuperar/otp");
      sessionStorage.setItem("emailRecuperacao", emailForm.value);
    }
  }

  return (
    <div className="bg-gradient-to-br from-background to-muted/20 flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-3 text-center">
          <div className="bg-primary/10 flex items-center justify-center w-12 h-12 mx-auto rounded-full">
            <KeyRound className="text-primary w-6 h-6" />
          </div>
          <CardTitle className="text-2xl font-bold">Recuperar Senha</CardTitle>
          <CardDescription>
            Digite seu email para receber um código de recuperação
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={emailForm.value}
              onChange={emailForm.onChange}
              onBlur={emailForm.onBlur}
              className="h-11"
            />
            <div className="min-h-5">
              <Error>{emailForm.error}</Error>
            </div>
          </div>

          {error && (
            <div className="bg-destructive/10 border-destructive/50 p-3 border rounded-lg">
              <p className="text-destructive text-sm font-medium">{error}</p>
            </div>
          )}

          <div className="bg-muted/50 p-4 border rounded-lg">
            <p className="text-muted-foreground text-sm">
              <strong className="text-foreground">Importante:</strong>{" "}
              Enviaremos um código de verificação para o email informado.
              Verifique sua caixa de entrada e spam.
            </p>
          </div>

          <div className="sm:flex-row flex flex-col-reverse gap-3">
            <Button
              variant="outline"
              onClick={() => navigate("/auth/login")}
              className="sm:w-auto w-full"
              disabled={loading}
            >
              Cancelar
            </Button>

            {loading ? (
              <BotaoLoading className="sm:flex-1 w-full">
                Enviando código...
              </BotaoLoading>
            ) : (
              <Button
                onClick={handleRecuperarSenha}
                className="sm:flex-1 w-full"
              >
                Enviar Código
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

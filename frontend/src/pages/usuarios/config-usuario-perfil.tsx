import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { Camera, Save, User } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

import type { ImagemState } from "@/@types/imagem";
import { BotaoLoading } from "@/components/botao-loading";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUsuario } from "@/contexts/usuario-context";
import { useAtualizarAvatar } from "@/domains/usuarios/hooks/use-atualizar-avatar";
import { useAtualizarNome } from "@/domains/usuarios/hooks/use-atualizar-nome";
import Error from "@/helpers/error";
import useForm from "@/hooks/use-form";
import { obterIniciais } from "@/utils/obter-iniciais";

export function ConfigUsuarioPerfil() {
  const [avatar, setAvatar] = React.useState<ImagemState>({
    vizualizacao: "",
    arquivo: null,
  });
  const [atualizou, setAtualizou] = React.useState(true);
  const { buscarUsuario } = useUsuario();
  const nomeUsuario = useForm({
    tipo: "obrigatorioMinMax",
    min: 3,
    max: 25,
  });
  const { data } = useUsuario();
  const inputFileRef = React.useRef<HTMLInputElement>(null);

  const { atualizarAvatar, loading } = useAtualizarAvatar();
  const { atualizarNome, carregando } = useAtualizarNome();
  const navigate = useNavigate();

  const nomeAntigo = React.useEffectEvent(() => {
    if (data?.nome) {
      nomeUsuario.setValue(data.nome);
    }
  });

  React.useEffect(() => {
    nomeAntigo();
  }, []);

  async function atualizarPerfil() {
    if (avatar.arquivo !== null) {
      await atualizarAvatar(avatar.arquivo);
      setAtualizou(true);
      await buscarUsuario();
      setAvatar({
        vizualizacao: "",
        arquivo: null,
      });
    }
    if (nomeUsuario.validate()) {
      await atualizarNome(nomeUsuario.value);
      setAtualizou(true);
      await buscarUsuario();
    }
  }

  const imagemAtual =
    avatar.arquivo !== null && avatar.vizualizacao
      ? avatar.vizualizacao
      : data?.foto_url;

  return (
    <div className=" container max-w-2xl p-0 pb-2 mt-0">
      <div className="space-y-6">
        <Card className="card-hover">
          <CardContent className="flex flex-col items-center gap-6">
            <div className="group relative">
              <Avatar className="border-border w-32 h-32 overflow-hidden rounded-full shadow-lg">
                <AvatarImage
                  src={imagemAtual}
                  alt={data?.nome}
                  className="object-cover w-40 h-40 rounded-full"
                />
                <AvatarFallback className="bg-linear-to-br from-primary/20 to-primary/10 text-primary flex items-center justify-center w-40 h-40 text-2xl font-bold rounded-full">
                  {obterIniciais(data?.nome)}
                </AvatarFallback>
              </Avatar>

              <button
                onClick={() => inputFileRef.current?.click()}
                className="bg-black/60 group-hover:opacity-100 top-1/2 left-1/2 absolute flex items-center justify-center w-40 h-40 transition-opacity -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 cursor-pointer"
              >
                <Camera className="w-8 h-8 text-white" />
              </button>
            </div>

            <div className="flex flex-col items-center w-full max-w-xs gap-2">
              <Input
                ref={inputFileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={({ currentTarget }) => {
                  setAvatar({
                    vizualizacao: currentTarget.files?.[0]
                      ? URL.createObjectURL(currentTarget.files[0])
                      : "",
                    arquivo: currentTarget.files?.[0] || null,
                  });

                  setAtualizou(false);
                }}
              />
              <Button
                variant="outline"
                className="w-full"
                onClick={() => inputFileRef.current?.click()}
              >
                <Camera className="w-4 h-4 mr-2" />
                Alterar Foto
              </Button>
              <div className="h-10">
                {avatar.arquivo && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      setAvatar({ vizualizacao: "", arquivo: null })
                    }
                  >
                    Remover Foto Selecionada
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <CardTitle>Informações Pessoais</CardTitle>
            <CardDescription>Atualize suas informações básicas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FieldGroup>
              <Field>
                <FieldLabel
                  htmlFor="nome-usuario"
                  className="flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  Nome Completo
                </FieldLabel>
                <Input
                  id="nome-usuario"
                  placeholder="Digite seu nome completo"
                  value={nomeUsuario.value}
                  onChange={({ currentTarget }) => {
                    nomeUsuario.setValue(currentTarget.value);
                    setAtualizou(false);
                  }}
                  onBlur={nomeUsuario.onBlur}
                  className="mt-1.5"
                  min={3}
                  max={25}
                />
                <FieldDescription>
                  Mínimo de 3 e máximo de 25 caracteres.
                </FieldDescription>

                <div className="h-5">
                  <Error>{nomeUsuario.error}</Error>
                </div>
              </Field>
            </FieldGroup>

            <FieldGroup>
              <Field>
                <Label htmlFor="email-usuario" className="text-sm font-medium">
                  Email
                </Label>
                <Input
                  id="email-usuario"
                  type="email"
                  value={data?.email || ""}
                  disabled
                  className="mt-1.5 bg-muted"
                />
                <p className="text-xs text-muted-foreground mt-1.5">
                  O email não pode ser alterado
                </p>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>

        <div className="sm:flex-row flex flex-col justify-end gap-3">
          <Button
            variant="outline"
            className="sm:w-auto w-full"
            onClick={() => navigate(-1)}
          >
            Cancelar
          </Button>

          {loading || carregando ? (
            <BotaoLoading className="sm:w-45 w-full">Salvando..</BotaoLoading>
          ) : (
            <Button
              className="sm:w-45 w-full"
              onClick={atualizarPerfil}
              disabled={atualizou}
            >
              <Save className="w-4 h-4 mr-2" />
              Salvar Alterações
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

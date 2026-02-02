import { KeyRound, Lock, Save, Trash2 } from "lucide-react";

import { InputMostrarSenha } from "@/components/input-mostrar-senha";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { useUsuario } from "@/contexts/usuario-context";
import { useAtualizarSenha } from "@/domains/usuarios/hooks/use-atualizar-senha";
import { useDeletarUsuario } from "@/domains/usuarios/hooks/use-deletar-usuario";
import Error from "@/helpers/error";
import Loading from "@/helpers/loading";
import useForm from "@/hooks/use-form";

export function ConfigUsuarioConta() {
  const senhaAntiga = useForm("obrigatorio");
  const novaSenha = useForm("senha");

  const { atualizarSenha, error } = useAtualizarSenha();
  const { deletarUsuarioFetch, loading: loadingDelete } = useDeletarUsuario();

  const { login } = useUsuario();

  function lidarAtualizarSenha() {
    if (senhaAntiga.validate() && novaSenha.validate()) {
      atualizarSenha(senhaAntiga.value, novaSenha.value);
    }
  }

  if (loadingDelete) return <Loading />;

  return (
    <div className=" container max-w-2xl p-0 pb-2 mt-0">
      <div className="space-y-6">
        <Card className="card-hover">
          <CardHeader>
            <CardTitle>Atualizar Senha</CardTitle>
            <CardDescription>
              Altere sua senha para manter sua conta segura
            </CardDescription>
          </CardHeader>
          <CardContent className="">
            <FieldGroup>
              <Field>
                <FieldLabel
                  htmlFor="senha-atual"
                  className="flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Senha Atual
                </FieldLabel>
                <InputMostrarSenha
                  id="senha-atual"
                  placeholder="Digite sua senha atual"
                  className="mt-1.5"
                  min={3}
                  max={25}
                  value={senhaAntiga.value}
                  onChange={({ currentTarget }) =>
                    senhaAntiga.setValue(currentTarget.value)
                  }
                  onBlur={senhaAntiga.onBlur}
                />
                <div className="min-h-5 mt-1 mb-5">
                  <Error>{senhaAntiga.error}</Error>
                </div>
              </Field>
            </FieldGroup>

            <FieldGroup>
              <Field>
                <FieldLabel
                  htmlFor="nova-senha"
                  className="flex items-center gap-2"
                >
                  <KeyRound className="w-4 h-4" />
                  Nova Senha
                </FieldLabel>
                <InputMostrarSenha
                  id="nova-senha"
                  placeholder="Digite sua nova senha"
                  className="mt-1.5"
                  min={3}
                  max={25}
                  value={novaSenha.value}
                  onChange={({ currentTarget }) =>
                    novaSenha.setValue(currentTarget.value)
                  }
                  onBlur={novaSenha.onBlur}
                />
                <div className="min-h-15 mt-1">
                  <Error>{novaSenha.error}</Error>
                </div>
              </Field>
            </FieldGroup>
            <div className="min-h-5 mt-1">
              <Error>{error}</Error>
            </div>

            <div className="sm:flex-row flex flex-col-reverse gap-3 pt-4">
              <Button variant="outline" className="sm:w-auto w-full">
                Cancelar
              </Button>

              <AlertDialog>
                <AlertDialogTrigger
                  asChild
                  disabled={
                    !!senhaAntiga.error ||
                    !!novaSenha.error ||
                    novaSenha.value === ""
                  }
                >
                  <Button className="sm:flex-1 w-full">
                    <Save className="w-4 h-4 mr-2" />
                    Alterar Senha
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Confirmar Alteração de Senha
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      Você está prestes a alterar sua senha. Certifique-se de
                      lembrar da nova senha, pois ela será necessária para
                      acessar sua conta. Deseja continuar?
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={lidarAtualizarSenha}>
                      Confirmar Alteração
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/50 card-hover">
          <CardHeader>
            <CardTitle className="text-destructive">Zona de Perigo</CardTitle>
            <CardDescription>
              Ações irreversíveis que afetam permanentemente sua conta
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-destructive/50 bg-destructive/5 p-4 border rounded-lg">
              <div className="flex flex-col gap-3">
                <div className="space-y-1">
                  <h4 className="text-destructive text-sm font-semibold">
                    Deletar Conta Permanentemente
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Esta ação não pode ser desfeita. Todos os seus dados,
                    eventos e informações serão permanentemente removidos de
                    nossos servidores.
                  </p>
                </div>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="sm:w-auto w-full">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Deletar Minha Conta
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-destructive">
                        Tem certeza absoluta?
                      </AlertDialogTitle>
                      <AlertDialogDescription className="space-y-3">
                        <p>
                          Esta ação é <strong>permanente e irreversível</strong>
                          . Ao deletar sua conta:
                        </p>
                        <ul className="space-y-1 text-sm list-disc list-inside">
                          <li>Todos os seus eventos serão excluídos</li>
                          <li>Suas informações pessoais serão removidas</li>
                          <li>Você perderá acesso a todos os dados</li>
                          <li>Não será possível recuperar sua conta</li>
                        </ul>
                        <p className="font-semibold">
                          Digite "DELETAR" abaixo para confirmar que você
                          entende as consequências.
                        </p>
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction
                        className="bg-destructive hover:bg-destructive/90"
                        onClick={async () => {
                          if (login) {
                            await deletarUsuarioFetch();
                            localStorage.removeItem("token");
                            window.location.reload();
                          }
                        }}
                      >
                        Sim, Deletar Permanentemente
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

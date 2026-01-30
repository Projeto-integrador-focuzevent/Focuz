import { ImagePlus, Rocket, Trash2 } from "lucide-react";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";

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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUsuario } from "@/contexts/usuario-context";
import { useBuscarEventoUnicoImpulsionado } from "@/domains/eventos/hooks/use-buscar-evento-unico-impulsionado";
import { useAtualizarBannerEventoImpulsionado } from "@/domains/eventos/impulsos/hook/use-atualizar-banner-evento-impulsionado";
import Error from "@/helpers/error";

const IMAGEM_VAZIA: ImagemState = { vizualizacao: "", arquivo: null };

export function PaginaEditarImpulsoEvento() {
  const [imagem, setImagem] = React.useState<ImagemState>(IMAGEM_VAZIA);

  const { impulsoEventoId } = useParams();
  const navigate = useNavigate();
  const { data: usuario } = useUsuario();
  const inputFileRef = React.useRef<HTMLInputElement>(null);

  const { atualizarBannerEventoImpulsionadoFetch, error, loading } =
    useAtualizarBannerEventoImpulsionado();

  const { evento: eventoImpulsionadoUnico } = useBuscarEventoUnicoImpulsionado(
    impulsoEventoId || ""
  );

  // Guarda o preview atual criado via URL.createObjectURL pra revogar depois
  const objectUrlRef = React.useRef<string | null>(null);

  // Carrega banner do backend, mas NÃO sobrescreve se o usuário já escolheu arquivo local
  React.useEffect(() => {
    if (!eventoImpulsionadoUnico?.banner_url) return;

    setImagem((estadoAtual) => {
      // se já tem arquivo local selecionado, mantém
      if (estadoAtual.arquivo) return estadoAtual;

      return {
        vizualizacao: eventoImpulsionadoUnico.banner_url,
        arquivo: null,
      };
    });
  }, [eventoImpulsionadoUnico?.banner_url]);

  // Cleanup do objectURL ao desmontar
  React.useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

  function handleSelecionarArquivo(target: HTMLInputElement) {
    const file = target.files?.[0] ?? null;

    // revoga preview antigo, se existir
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    if (!file) {
      setImagem(IMAGEM_VAZIA);
      return;
    }

    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;

    setImagem({
      vizualizacao: url,
      arquivo: file,
    });
  }

  function handleRemoverBanner() {
    // revoga preview criado via objectURL
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    // limpa estado
    setImagem(IMAGEM_VAZIA);

    // limpa o input file pra permitir selecionar o mesmo arquivo de novo
    if (inputFileRef.current) inputFileRef.current.value = "";
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!imagem.arquivo) return;

    const formData = new FormData();
    formData.append("banner_evento_impulso", imagem.arquivo);

    const response = await atualizarBannerEventoImpulsionadoFetch(
      formData,
      impulsoEventoId || ""
    );

    if (!response?.error) {
      navigate(
        `/eventos/impulsionado/unico/${impulsoEventoId}/evento/${eventoImpulsionadoUnico?.evento.id}/info`
      );
    }
  }

  return (
    <div className="container max-w-6xl px-4 py-8 mx-auto">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 flex items-center justify-center w-10 h-10 rounded-full">
              <Rocket className="text-primary w-5 h-5" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Editar Impulso do Evento
              </h1>
              <p className="text-muted-foreground">
                Atualize o banner do seu evento impulsionado
              </p>
            </div>
          </div>
        </div>

        <div className="lg:grid-cols-2 grid grid-cols-1 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Banner do Impulso</CardTitle>
              <CardDescription>
                Envie uma imagem chamativa para destacar seu evento
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="arquivo">Selecionar Banner</Label>
                  <Input
                    ref={inputFileRef}
                    type="file"
                    name="arquivo"
                    id="arquivo"
                    accept="image/*"
                    className="hidden"
                    onChange={({ target }) => handleSelecionarArquivo(target)}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => inputFileRef.current?.click()}
                    className="w-full"
                  >
                    <ImagePlus className="w-4 h-4 mr-2" />
                    {imagem.arquivo ? "Alterar Banner" : "Adicionar Banner"}
                  </Button>
                </div>

                <div className="bg-muted/50 p-4 border rounded-lg">
                  <p className="text-muted-foreground text-sm">
                    <strong className="text-foreground">Importante:</strong>{" "}
                    Você poderá trocar o banner do evento depois caso deseje,
                    enquanto o impulso estiver ativo.
                  </p>
                </div>

                <div className="min-h-5">
                  <Error>{error}</Error>
                </div>

                <div className="sm:flex-row flex flex-col-reverse gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(-1)}
                    className="sm:w-auto w-full"
                    disabled={loading}
                  >
                    Cancelar
                  </Button>

                  {loading ? (
                    <BotaoLoading className="sm:flex-1 w-full">
                      Enviando...
                    </BotaoLoading>
                  ) : (
                    <Button
                      type="submit"
                      className="sm:flex-1 w-full"
                      disabled={!imagem.arquivo}
                    >
                      <Rocket className="w-4 h-4 mr-2" />
                      Atualizar Impulso
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Pré-visualização</CardTitle>
              <CardDescription>Veja como seu banner ficará</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center flex-1">
              {imagem.vizualizacao ? (
                <div className="relative w-full h-full min-h-[400px] rounded-lg overflow-hidden border group">
                  <img
                    src={imagem.vizualizacao}
                    alt="Preview do banner"
                    className="object-cover w-full h-full"
                  />
                  <div className="top-2 right-2 absolute">
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={handleRemoverBanner}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Remover
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg w-full min-h-[400px]">
                  <ImagePlus className="text-muted-foreground w-12 h-12 mb-4" />
                  <p className="text-muted-foreground text-sm font-medium">
                    Nenhum banner selecionado
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    Adicione uma imagem para ver a pré-visualização
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dicas para um banner efetivo</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-muted-foreground space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Use imagens de alta qualidade (mínimo 1200x630 pixels)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Adicione texto chamativo e fácil de ler</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Destaque as informações principais (data, local, horário)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Use cores que chamem atenção mas mantenham a harmonia</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

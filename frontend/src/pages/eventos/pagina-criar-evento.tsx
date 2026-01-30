import {
  Calendar,
  Clock,
  ImagePlus,
  Mail,
  MapPin,
  Phone,
  Trash2,
  X,
} from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

import type { CidadeEstado } from "@/@types/cidades";
import type { Coordenadas } from "@/@types/geo";
import { BotaoLoading } from "@/components/botao-loading";
import { MapaEvento } from "@/components/mapas/mapa-evento";
import { SelectCategoria } from "@/components/select-categoria";
import SelectDataHora from "@/components/select-data-hora";
import { SelectEstadoCidade } from "@/components/select-estado-cidade";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useUsuario } from "@/contexts/usuario-context";
import { useCriarEvento } from "@/domains/eventos/hooks/use-criar-evento";
import Error from "@/helpers/error";
import useForm from "@/hooks/use-form";
import { buscarCoordenadasCidade } from "@/services/geocoding";
import { buscarEnderecoPorCoordenadas } from "@/services/reverseGeocoding";

interface ImagemState {
  vizualizacao: string;
  arquivo: File | null;
}

export function PaginaCriarEvento() {
  const [local, setLocal] = React.useState<Coordenadas | undefined>();
  const [enderecoTexto, setEnderecoTexto] = React.useState<string | null>(null);
  const [cidade, setCidade] = React.useState<CidadeEstado | null>(null);
  const [imagem, setImagem] = React.useState<ImagemState>();
  const [pago, setPago] = React.useState(false);
  const [categoria, setCategoria] = React.useState("");
  const [coordenadas, setCoordenadas] = React.useState<Coordenadas | null>(
    null
  );
  const descricaoForm = useForm("obrigatorio");
  const tituloForm = useForm("obrigatorio");
  const telefoneForm = useForm("telefone");
  const emailForm = useForm("email");
  const instagram = useForm("instagram");

  const [dataHoraSelecionadaInicio, setDataHoraSelecionadaInicio] =
    React.useState<Date | null>(null);
  const [dataHoraSelecionadaFim, setDataHoraSelecionadaFim] =
    React.useState<Date | null>(null);

  const { criarEventoFetch, loading, error } = useCriarEvento();
  const navigate = useNavigate();

  const { data } = useUsuario();

  React.useEffect(() => {
    if (!local) return;
    buscarEnderecoPorCoordenadas(local.latitude, local.longitude)
      .then((endereco) => setEnderecoTexto(endereco.enderecoCompleto ?? null))
      .catch(() => setEnderecoTexto(null));
  }, [local]);

  React.useEffect(() => {
    if (!cidade) return;
    buscarCoordenadasCidade(cidade.nome, cidade.estado.nome).then((res) => {
      setCoordenadas(res ?? null);
    });
  }, [cidade]);

  const formularioValido = React.useMemo(() => {
    return (
      tituloForm.value.trim() !== "" &&
      !tituloForm.error &&
      descricaoForm.value.trim() !== "" &&
      !descricaoForm.error &&
      imagem?.arquivo instanceof File &&
      cidade !== null &&
      coordenadas !== null &&
      local !== undefined &&
      categoria !== "" &&
      dataHoraSelecionadaInicio !== null &&
      dataHoraSelecionadaFim !== null
    );
  }, [
    tituloForm.value,
    tituloForm.error,
    imagem,
    cidade,
    coordenadas,
    local,
    categoria,
    dataHoraSelecionadaInicio,
    dataHoraSelecionadaFim,
    descricaoForm,
  ]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const formData = new FormData();

    if (imagem?.arquivo) {
      formData.append("banner_evento", imagem.arquivo);
    }

    formData.append("titulo", tituloForm.value);
    formData.append("descricao", descricaoForm.value);
    formData.append("isEventoPago", pago.toString());
    formData.append("dataHoraInicio", dataHoraSelecionadaInicio!.toISOString());
    formData.append("dataHoraFim", dataHoraSelecionadaFim!.toISOString());
    formData.append("latitude", coordenadas!.latitude.toString());
    formData.append("longitude", coordenadas!.longitude.toString());
    formData.append("categoriaEventoId", categoria);
    formData.append("cidadeId", cidade!.id);

    if (telefoneForm.validate())
      formData.append("telefoneContato", telefoneForm.value);
    if (instagram.validate()) formData.append("instagram", instagram.value);
    if (emailForm.validate()) formData.append("emailContato", emailForm.value);

    const errorCriarEvento = await criarEventoFetch(formData);

    console.log(error);
    if (!errorCriarEvento && !loading) {
      navigate(`/perfil/eventos/${data?.id}`);
    }
  }

  const inputFileRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="container max-w-4xl px-4 py-8 mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Criar Novo Evento
          </h1>
          <p className="text-muted-foreground">
            Preencha as informações do seu evento e compartilhe com a comunidade
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informações Básicas</CardTitle>
            <CardDescription>Título e descrição do evento</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="titulo">
                Título do Evento <span className="text-destructive">*</span>
              </Label>
              <Input
                id="titulo"
                placeholder="Digite o título do evento"
                onChange={tituloForm.onChange}
                onBlur={tituloForm.onBlur}
                value={tituloForm.value}
                maxLength={60}
              />
              <p className="text-muted-foreground text-xs">
                {tituloForm.value.length}/60 caracteres
              </p>
              <div className="min-h-5">
                <Error>{tituloForm.error}</Error>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="descricao">
                Descrição <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="descricao"
                placeholder="Descreva os detalhes do evento"
                className="min-h-32 resize-none"
                onChange={descricaoForm.onChange}
                onBlur={descricaoForm.onBlur}
                value={descricaoForm.value}
                maxLength={400}
              />
              <p className="text-muted-foreground text-xs">
                {descricaoForm.value.length}/400 caracteres
              </p>
              <div className="min-h-5">
                <Error>{descricaoForm.error}</Error>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informações de Contato</CardTitle>
            <CardDescription>
              Formas de contato para os participantes (opcional)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="telefone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Telefone
              </Label>
              <Input
                id="telefone"
                type="text"
                placeholder="(11) 91234-5678"
                onChange={telefoneForm.onChange}
                onBlur={telefoneForm.onBlur}
                value={telefoneForm.value}
              />
              <div className="min-h-5">
                <Error>{telefoneForm.error}</Error>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="exemplo@email.com"
                onChange={emailForm.onChange}
                onBlur={emailForm.onBlur}
                value={emailForm.value}
              />
              <div className="min-h-5">
                <Error>{emailForm.error}</Error>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="instagram" className="flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                Instagram
              </Label>
              <Input
                id="instagram"
                type="text"
                placeholder="@usuario"
                onChange={instagram.onChange}
                onBlur={instagram.onBlur}
                value={instagram.value}
              />
              <div className="min-h-5">
                <Error>{instagram.error}</Error>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Localização do Evento</CardTitle>
            <CardDescription>
              Selecione onde o evento acontecerá
            </CardDescription>
          </CardHeader>
          <CardContent className=" space-y-4">
            <div className="space-y-2">
              <Label>
                Cidade e Estado <span className="text-destructive">*</span>
              </Label>
              <SelectEstadoCidade
                onCidadeChange={setCidade}
                className="flex flex-wrap gap-2"
              />
            </div>

            <div className="space-y-2">
              <Label>
                Categoria <span className="text-destructive">*</span>
              </Label>
              <SelectCategoria onCategoriaChange={setCategoria} />
            </div>

            <div className="">
              {cidade && coordenadas && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Local Exato <span className="text-destructive">*</span>
                    </Label>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setCidade(null);
                        setLocal(undefined);
                        setEnderecoTexto(null);
                      }}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Remover
                    </Button>
                  </div>
                  <MapaEvento
                    centro={{
                      latitude: coordenadas?.latitude,
                      longitude: coordenadas?.longitude,
                    }}
                    valor={local}
                    aoSelecionar={setLocal}
                    estado={cidade?.estado.nome}
                    cidade={cidade?.nome}
                  />
                  {enderecoTexto && (
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <p className="flex items-center gap-2 text-sm">
                        <MapPin className="text-primary shrink-0 w-4 h-4" />
                        {enderecoTexto}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data e Horário</CardTitle>
            <CardDescription>Defina quando o evento acontecerá</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="md:grid-cols-2 grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Início <span className="text-destructive">*</span>
                </Label>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="justify-start w-full font-normal text-left"
                    >
                      <Clock className="w-4 h-4 mr-2" />
                      {dataHoraSelecionadaInicio
                        ? `${dataHoraSelecionadaInicio.toLocaleDateString(
                            "pt-BR"
                          )} ${dataHoraSelecionadaInicio.toLocaleTimeString(
                            "pt-BR",
                            { hour: "2-digit", minute: "2-digit" }
                          )}`
                        : "Selecionar data e hora"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Definir Data e Hora de Início</DialogTitle>
                      <DialogDescription>
                        Selecione quando seu evento começará
                      </DialogDescription>
                    </DialogHeader>
                    <SelectDataHora onChange={setDataHoraSelecionadaInicio} />
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Término <span className="text-destructive">*</span>
                </Label>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="justify-start w-full font-normal text-left"
                    >
                      <Clock className="w-4 h-4 mr-2" />
                      {dataHoraSelecionadaFim
                        ? `${dataHoraSelecionadaFim.toLocaleDateString(
                            "pt-BR"
                          )} ${dataHoraSelecionadaFim.toLocaleTimeString(
                            "pt-BR",
                            { hour: "2-digit", minute: "2-digit" }
                          )}`
                        : "Selecionar data e hora"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Definir Data e Hora de Término</DialogTitle>
                      <DialogDescription>
                        Selecione quando seu evento terminará
                      </DialogDescription>
                    </DialogHeader>
                    <SelectDataHora onChange={setDataHoraSelecionadaFim} />
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Banner e Configurações</CardTitle>
            <CardDescription>
              Adicione uma imagem e defina o tipo do evento
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>
                Banner do Evento <span className="text-destructive">*</span>
              </Label>
              <div className="flex flex-col gap-4">
                {imagem?.vizualizacao && (
                  <div className="relative w-full h-64 overflow-hidden border rounded-lg">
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
                        onClick={() => setImagem(undefined)}
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Remover
                      </Button>
                    </div>
                  </div>
                )}
                <Input
                  ref={inputFileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={({ target }) => {
                    setImagem({
                      vizualizacao: target.files?.[0]
                        ? URL.createObjectURL(target.files[0])
                        : "",
                      arquivo: target.files?.[0] || null,
                    });
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => inputFileRef.current?.click()}
                  className="w-full"
                >
                  <ImagePlus className="w-4 h-4 mr-2" />
                  {imagem?.arquivo ? "Alterar Banner" : "Adicionar Banner"}
                </Button>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label
                  htmlFor="evento-pago"
                  className="text-base font-medium cursor-pointer"
                >
                  Evento Pago
                </Label>
                <p className="text-muted-foreground text-sm">
                  Marque se os participantes precisam pagar ingresso
                </p>
              </div>
              <Switch
                id="evento-pago"
                checked={pago}
                onCheckedChange={setPago}
              />
            </div>
          </CardContent>
        </Card>

        <div className="sm:flex-row flex flex-col justify-end gap-3">
          <Button
            variant="outline"
            type="button"
            className="sm:w-auto w-full"
            onClick={() => navigate(-1)}
          >
            Cancelar
          </Button>
          {loading ? (
            <BotaoLoading>Criando...</BotaoLoading>
          ) : (
            <Button
              type="submit"
              className="sm:w-auto w-full"
              disabled={!formularioValido}
            >
              Criar Evento
            </Button>
          )}
        </div>
        <Error>{error}</Error>
      </form>
    </div>
  );
}

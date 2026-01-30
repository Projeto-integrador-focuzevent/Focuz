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
import { useNavigate, useParams } from "react-router-dom";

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
import { useEditarEvento } from "@/domains/eventos/hooks/use-editar-evento";
import { useEventoUnico } from "@/domains/eventos/hooks/use-evento-unico";
import Error from "@/helpers/error";
import Loading from "@/helpers/loading";
import useForm from "@/hooks/use-form";
import { buscarCoordenadasCidade } from "@/services/geocoding";
import { buscarEnderecoPorCoordenadas } from "@/services/reverseGeocoding";

interface ImagemState {
  vizualizacao: string;
  arquivo: File | null;
}

interface ValoresIniciais {
  titulo: string;
  descricao: string;
  isEventoPago: boolean;
  categoriaEventoId: string;
  cidadeId: string;
  estadoId: string;
  latitude: number | null;
  longitude: number | null;
  dataHoraInicio: string | null;
  dataHoraFim: string | null;
  telefone: string;
  email: string;
  instagram: string;
  bannerUrl: string | null;
}

export function PaginaEditarEvento() {
  const navigate = useNavigate();
  const { eventoId } = useParams();
  const { data } = useUsuario();

  // Estados do formulário
  const [local, setLocal] = React.useState<Coordenadas | undefined>();
  const [enderecoTexto, setEnderecoTexto] = React.useState<string | null>(null);
  const [cidade, setCidade] = React.useState<CidadeEstado | null>(null);
  const [cidadeId, setCidadeId] = React.useState<string>("");
  const [estadoId, setEstadoId] = React.useState<string>("");
  const [imagem, setImagem] = React.useState<ImagemState>();
  const [pago, setPago] = React.useState(false);
  const [categoria, setCategoria] = React.useState("");
  const [coordenadas, setCoordenadas] = React.useState<Coordenadas | null>(
    null
  );
  const [errorValidar, setErrorValidar] = React.useState("");
  const [dataHoraSelecionadaInicio, setDataHoraSelecionadaInicio] =
    React.useState<Date | null>(null);
  const [dataHoraSelecionadaFim, setDataHoraSelecionadaFim] =
    React.useState<Date | null>(null);
  const [valoresIniciais, setValoresIniciais] =
    React.useState<ValoresIniciais | null>(null);
  const [atualizou, setAtualizou] = React.useState(false);

  // Hooks
  const tituloForm = useForm("obrigatorio");
  const descricaoForm = useForm("obrigatorio");
  const telefoneForm = useForm("telefone");
  const emailForm = useForm("email");
  const instagram = useForm("instagram");
  const inputFileRef = React.useRef<HTMLInputElement>(null);

  const {
    editarEventoFetch,
    loading,
    error: errorEditarEvento,
  } = useEditarEvento();

  const { evento, loading: loadingEvento } = useEventoUnico({
    eventoId: eventoId || "",
  });

  const carregarDadosEvento = React.useEffectEvent(() => {
    if (!evento || valoresIniciais) return; // Só carrega uma vez

    const valores: ValoresIniciais = {
      titulo: evento.titulo || "",
      descricao: evento.descricao || "",
      isEventoPago: evento.is_evento_pago || false,
      categoriaEventoId: evento.categoria_evento_id || "",
      cidadeId: evento.cidade_id || "",
      estadoId: evento.cidade?.estado?.id || "",
      latitude: evento.latitude ? +evento.latitude : null,
      longitude: evento.longitude ? +evento.longitude : null,
      dataHoraInicio: evento.data_hora_inicio || null,
      dataHoraFim: evento.data_hora_fim || null,
      telefone: evento.telefone_contato || "",
      email: evento.email_contato || "",
      instagram: evento.instagram || "",
      bannerUrl: evento.banner_evento_url || null,
    };

    // Preencher formulário com dados do evento
    tituloForm.setValue(valores.titulo);
    descricaoForm.setValue(valores.descricao);
    setPago(valores.isEventoPago);
    setCategoria(valores.categoriaEventoId);
    setCidadeId(valores.cidadeId);
    setEstadoId(valores.estadoId);
    telefoneForm.setValue(valores.telefone);
    emailForm.setValue(valores.email);
    instagram.setValue(valores.instagram);

    if (evento.cidade) {
      setCidade({
        id: evento.cidade.id,
        nome: evento.cidade.nome,
        estado_id: evento.cidade.estado.id,
        estado: evento.cidade.estado,
      });
    }

    if (valores.latitude && valores.longitude) {
      const coords = {
        latitude: valores.latitude,
        longitude: valores.longitude,
      };
      setLocal(coords);
      setCoordenadas(coords);
    }

    if (valores.dataHoraInicio) {
      setDataHoraSelecionadaInicio(new Date(valores.dataHoraInicio));
    }

    if (valores.dataHoraFim) {
      setDataHoraSelecionadaFim(new Date(valores.dataHoraFim));
    }

    if (valores.bannerUrl) {
      setImagem({
        vizualizacao: valores.bannerUrl,
        arquivo: null,
      });
    }

    // Armazena valores iniciais para comparação
    setValoresIniciais(valores);
  });

  React.useEffect(() => {
    carregarDadosEvento();
  }, [evento]);

  // Buscar endereço por coordenadas
  React.useEffect(() => {
    if (!local) return;
    buscarEnderecoPorCoordenadas(local.latitude, local.longitude)
      .then((endereco) => setEnderecoTexto(endereco.enderecoCompleto ?? null))
      .catch(() => setEnderecoTexto(null));
  }, [local]);

  // Buscar coordenadas da cidade
  React.useEffect(() => {
    if (!cidade) return;
    buscarCoordenadasCidade(cidade.nome, cidade.estado.nome).then((res) => {
      setCoordenadas(res ?? null);
    });
  }, [cidade]);

  // ✅ AQUI É O QUE DESBLOQUEIA O BOTÃO:
  // - recalcula se "tem alteração" comparando com valores iniciais
  // - limpa errorValidar assim que o usuário mexer em algo
  React.useEffect(() => {
    if (!valoresIniciais) return;

    // limpa erro de validação quando o usuário muda algo
    if (errorValidar) setErrorValidar("");

    const mudou =
      (imagem?.arquivo instanceof File) ||
      tituloForm.value.trim() !== valoresIniciais.titulo ||
      descricaoForm.value.trim() !== valoresIniciais.descricao ||
      pago !== valoresIniciais.isEventoPago ||
      (dataHoraSelecionadaInicio?.toISOString() ?? null) !==
        valoresIniciais.dataHoraInicio ||
      (dataHoraSelecionadaFim?.toISOString() ?? null) !==
        valoresIniciais.dataHoraFim ||
      (coordenadas?.latitude ?? null) !== valoresIniciais.latitude ||
      (coordenadas?.longitude ?? null) !== valoresIniciais.longitude ||
      categoria !== valoresIniciais.categoriaEventoId ||
      cidadeId !== valoresIniciais.cidadeId ||
      telefoneForm.value.trim() !== valoresIniciais.telefone ||
      emailForm.value.trim() !== valoresIniciais.email ||
      instagram.value.trim() !== valoresIniciais.instagram;

    setAtualizou(mudou);
  }, [
    valoresIniciais,
    errorValidar,
    imagem?.arquivo,
    tituloForm.value,
    descricaoForm.value,
    pago,
    dataHoraSelecionadaInicio,
    dataHoraSelecionadaFim,
    coordenadas?.latitude,
    coordenadas?.longitude,
    categoria,
    cidadeId,
    telefoneForm.value,
    emailForm.value,
    instagram.value,
  ]);

  // Validar campos obrigatórios
  const validarCamposObrigatorios = (): boolean => {
    const erros: string[] = [];

    if (!tituloForm.value.trim()) {
      erros.push("Título é obrigatório");
      setErrorValidar("Título é obrigatório");
      tituloForm.validate();
    }

    if (!descricaoForm.value.trim()) {
      erros.push("Descrição é obrigatória");
      setErrorValidar("Descrição é obrigatória");
      descricaoForm.validate();
    }

    if (!categoria) {
      erros.push("Categoria é obrigatória");
      setErrorValidar("Categoria é obrigatória");
    }

    if (!cidadeId) {
      erros.push("Cidade é obrigatória");
      setErrorValidar("Cidade é obrigatória");
    }

    if (!dataHoraSelecionadaInicio) {
      erros.push("Data de início é obrigatória");
      setErrorValidar("Data de início é obrigatória");
    }

    if (!dataHoraSelecionadaFim) {
      erros.push("Data de término é obrigatória");
      setErrorValidar("Data de término é obrigatória");
    }

    if (!coordenadas) {
      erros.push("Localização é obrigatória");
      setErrorValidar("Localização é obrigatória");
    }

    return erros.length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    // Validar campos obrigatórios
    if (!validarCamposObrigatorios()) {
      return;
    }

    // Validar campos de contato (se preenchidos, devem ser válidos)
    if (telefoneForm.value && telefoneForm.error) {
      telefoneForm.validate();
      return;
    }

    if (emailForm.value && emailForm.error) {
      emailForm.validate();
      return;
    }

    if (instagram.value && instagram.error) {
      instagram.validate();
      return;
    }

    if (!valoresIniciais) return;

    const formData = new FormData();

    // Adicionar apenas campos alterados
    if (imagem?.arquivo instanceof File) {
      formData.append("atualizar_banner_evento", imagem.arquivo);
    }

    if (tituloForm.value !== valoresIniciais.titulo) {
      formData.append("titulo", tituloForm.value.trim());
    }

    if (descricaoForm.value !== valoresIniciais.descricao) {
      formData.append("descricao", descricaoForm.value.trim());
    }

    if (pago !== valoresIniciais.isEventoPago) {
      formData.append("isEventoPago", pago.toString());
    }

    if (
      dataHoraSelecionadaInicio?.toISOString() !==
      valoresIniciais.dataHoraInicio
    ) {
      formData.append(
        "dataHoraInicio",
        dataHoraSelecionadaInicio!.toISOString()
      );
    }

    if (dataHoraSelecionadaFim?.toISOString() !== valoresIniciais.dataHoraFim) {
      formData.append("dataHoraFim", dataHoraSelecionadaFim!.toISOString());
    }

    if (coordenadas?.latitude !== valoresIniciais.latitude) {
      formData.append("latitude", coordenadas!.latitude.toString());
    }

    if (coordenadas?.longitude !== valoresIniciais.longitude) {
      formData.append("longitude", coordenadas!.longitude.toString());
    }

    if (categoria !== valoresIniciais.categoriaEventoId) {
      formData.append("categoriaEventoId", categoria);
    }

    if (cidadeId !== valoresIniciais.cidadeId) {
      formData.append("cidadeId", cidadeId);
    }

    // Campos de contato: só envia se alterados
    if (telefoneForm.value !== valoresIniciais.telefone) {
      formData.append("telefone", telefoneForm.value.trim());
    }

    if (emailForm.value !== valoresIniciais.email) {
      formData.append("email", emailForm.value.trim());
    }

    if (instagram.value !== valoresIniciais.instagram) {
      formData.append("instagram", instagram.value.trim());
    }

    const error = await editarEventoFetch(formData, eventoId || "");

    console.log(error)

    if (!error) {
      navigate(`/eventos/${eventoId}`);
    }
  };

  if (loadingEvento || !evento) return <Loading />;

  return (
    <div className="container max-w-4xl px-4 py-8 mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Editar Evento</h1>
          <p className="text-muted-foreground">
            Atualize as informações do seu evento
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
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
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
            <CardDescription>Selecione onde o evento acontecerá</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <CardDescription>
                cidade: {evento.cidade.nome} , estado: {evento.cidade.estado.nome}
              </CardDescription>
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
              <SelectCategoria
                onCategoriaChange={setCategoria}
                categoriaSelecionadaId={categoria}
              />
            </div>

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
                    latitude: coordenadas.latitude,
                    longitude: coordenadas.longitude,
                  }}
                  valor={local}
                  aoSelecionar={setLocal}
                  estado={cidade.estado.nome}
                  cidade={cidade.nome}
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
              <Label>Banner do Evento</Label>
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
            <BotaoLoading>Salvando...</BotaoLoading>
          ) : (
            <Button
              type="submit"
              className="sm:w-auto w-full"
              disabled={!!errorValidar || !atualizou}
            >
              Salvar Alterações
            </Button>
          )}
        </div>

        <Error>{errorEditarEvento || errorValidar}</Error>
      </form>
    </div>
  );
}

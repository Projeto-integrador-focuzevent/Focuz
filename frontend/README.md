# Focuz Frontend

Aplicação web frontend do projeto **Focuz**, responsável pela interface de gerenciamento de eventos, impulsionamento de eventos e área autenticada de usuários.  
Este projeto é apenas o **front-end** e consome uma **API externa** para autenticação, listagem de eventos, impulsos e dados de usuário.

---

## Visão geral

Este frontend fornece:

- Fluxo de autenticação (login, cadastro, recuperação e redefinição de senha via OTP).
- Dashboard principal com visão geral e navegação entre áreas.
- Listagem, filtro e visualização de eventos.
- Criação, edição e gerenciamento de eventos.
- Impulsionamento de eventos (criação, edição e histórico de impulsos).
- Área de perfil do usuário (dados pessoais, avatar, conta, histórico de impulsos).
- Exibição de mapas e localização de eventos.
- Gráficos e tabelas interativas para visualização de dados.

Toda a comunicação de dados (eventos, usuários, impulsos, etc.) é feita por meio de uma **API HTTP** configurada no código.

---

## Principais funcionalidades

Com base na estrutura de páginas e serviços presentes no código, o frontend oferece:

- **Autenticação e segurança**
  - Páginas de login, cadastro, recuperação de senha, OTP e nova senha:
    - `src/pages/login/login.tsx`
    - `src/pages/login/pagina-login.tsx`
    - `src/pages/login/pagina-signup.tsx`
    - `src/pages/login/pagina-recuperar-senha.tsx`
    - `src/pages/login/paginta-otp.tsx`
    - `src/pages/login/pagina-nova-senha.tsx`
  - Contexto de usuário com login, auto-login e logout:
    - `src/contexts/usuario-context.tsx`
  - Consumo de endpoints como `/auth/login`, `/auth/recuperar-senha` e `/usuarios/me` via `api`.

- **Gestão de usuários**
  - Páginas de perfil, configurações de conta e histórico de impulsos:
    - `src/pages/usuarios/perfil-usuario.tsx`
    - `src/pages/usuarios/config-usuario.tsx`
    - `src/pages/usuarios/config-usuario-perfil.tsx`
    - `src/pages/usuarios/config-usuario-conta.tsx`
    - `src/pages/usuarios/pagina-historico-impulsos.tsx`
  - Serviços e hooks para atualização de nome, senha, avatar, deleção e registro de usuário:
    - `src/domains/usuarios/services/*.ts`
    - `src/domains/usuarios/hooks/*.ts`

- **Gestão de eventos**
  - Listagem, filtro e visualização detalhada de eventos:
    - `src/pages/eventos/eventos.tsx`
    - `src/pages/eventos/pagina-eventos-principal.tsx`
    - `src/pages/eventos/pagina-evento.tsx`
    - `src/pages/eventos/pagina-evento-unico.tsx`
    - `src/pages/eventos/pagina-evento-unico-impulsionado.tsx`
  - Criação e edição de eventos:
    - `src/pages/eventos/pagina-criar-evento.tsx`
    - `src/pages/eventos/pagina-editar-evento.tsx`
  - Consumo de serviços de eventos:
    - `src/domains/eventos/services/eventos.ts`
    - `src/domains/eventos/services/criar-evento.ts`
    - `src/domains/eventos/services/editar-evento.ts`
    - `src/domains/eventos/services/evento-unico.ts`
    - `src/domains/eventos/services/eventos-usuario.ts`

- **Impulsos de eventos**
  - Páginas para impulsionar eventos, editar impulsos e visualizar detalhes:
    - `src/pages/eventos/impulsos/impulsionar-evento.tsx`
    - `src/pages/eventos/pagina-info-evento-impulsionado.tsx`
    - `src/pages/eventos/pagina-evento-impulsionado.tsx`
  - Serviços e hooks específicos de impulsos:
    - `src/domains/eventos/impulsos/services/*.ts`
    - `src/domains/eventos/impulsos/hook/*.ts`

- **Dashboard, mapas e visualizações**
  - Dashboard principal:
    - `src/pages/dashboard/pagina-dashboard.tsx`
  - Mapas utilizando Leaflet / React Leaflet:
    - `src/components/mapas/mapa-evento.tsx`
    - `src/components/mapas/mapa-evento-unico.tsx`
    - `src/components/mapas/centralizar-mapa.tsx`
  - Gráficos e tabelas:
    - `src/components/chart-area-interactive.tsx`
    - `src/components/graficos/grafico-acessos-eventos.tsx`
    - `src/components/data-table.tsx`
    - `src/components/tabela-historico-eventos.tsx`

- **Outras funcionalidades de UI/UX**
  - Sidebar, navegação, header, notificações e temas:
    - `src/components/app-sidebar.tsx`
    - `src/components/site-header.tsx`
    - `src/components/nav-main.tsx`
    - `src/components/nav-user.tsx`
    - `src/components/notificacao.tsx`
    - `src/components/mode-toggle.tsx`
    - `src/components/theme-provider.tsx`
  - Formulários e UI reutilizável baseada em Radix UI + Tailwind:
    - `src/components/ui/*.tsx`

---

## Tecnologias usadas

Conforme o `package.json` e a estrutura do projeto:

- **Framework / build**
  - React (`react`, `react-dom`)
  - TypeScript
  - Vite (`vite`, `@vitejs/plugin-react`)
- **Estilização e UI**
  - Tailwind CSS (`tailwindcss`, `@tailwindcss/vite`, `prettier-plugin-tailwind-css`)
  - Radix UI (`@radix-ui/react-*`)
  - Componentes utilitários baseados em Tailwind + Radix em `src/components/ui`
- **Estado / UX**
  - Context API (`src/contexts/usuario-context.tsx`)
  - `sonner` (toasts/notificações)
- **Roteamento**
  - `react-router-dom` (definido em `src/routes/index.tsx`)
- **HTTP e API**
  - `axios` (`src/services/api.ts`, `src/services/interceptors.ts`)
- **Mapas**
  - `leaflet`, `react-leaflet`, `@types/leaflet`
- **Tabelas e dados**
  - `@tanstack/react-table`
- **Gráficos**
  - `recharts`
- **Carrosséis e sliders**
  - `swiper`
  - `embla-carousel-react`, `embla-carousel-autoplay`
- **Outras libs**
  - `zod` (validação)
  - `lucide-react`, `@tabler/icons-react` (ícones)
  - `clsx`, `class-variance-authority`, `tailwind-merge`
  - `date-fns`

---

## Requisitos para rodar

Com base nos arquivos do projeto:

- **Node.js**: necessário para executar os scripts do `package.json` (versão exata não está especificada no código).
- **Gerenciador de pacotes**:
  - O projeto usa `package-lock.json`, indicando uso de **npm**.
- **Dependências do projeto**:
  - Instaladas via `npm install`, conforme `package.json`.

Não há, no código, especificação de versões mínimas de Node ou npm, nem requisitos adicionais explícitos além dos pacotes do `package.json`.

---

## Instalação do projeto

Dentro da pasta do frontend (`frontend`):

```bash
# Instalar dependências
npm install
```

Este comando usa o `package.json` e o `package-lock.json` presentes na raiz do frontend.

---

## Como rodar em desenvolvimento

Os scripts estão definidos em `package.json`:

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview",
  "format": "prettier --write \"src/**/*.{ts,tsx,css}\""
}
```

Para rodar em modo desenvolvimento:

```bash
npm run dev
```

Isso iniciará o servidor de desenvolvimento do Vite. A porta padrão do Vite geralmente é `5173` (não está fixada no código, é comportamento padrão do Vite).

---

## Como gerar build / rodar em produção

### Gerar build de produção

```bash
npm run build
```

Esse comando:

- Roda `tsc -b` (build TypeScript com base nos `tsconfig.*.json`).
- Em seguida, executa `vite build` para gerar os arquivos estáticos de produção.

O resultado da build (pasta de saída) é configurado pelo Vite (ver `vite.config.ts` caso queira personalizar). O caminho exato da pasta de saída segue a configuração padrão do Vite ou o que estiver nesse arquivo.

### Pré-visualizar o build

Para rodar um servidor de pré-visualização usando o build gerado:

```bash
npm run preview
```

Esse comando usa o `vite preview` para servir os arquivos gerados em modo de produção.

---

## Estrutura básica de pastas

Resumo das principais pastas dentro de `src/` (com base no conteúdo real do repositório):

```text
src/
  App.tsx                # Componente raiz da aplicação
  main.tsx               # Ponto de entrada React + Vite
  index.css              # Estilos globais

  routes/
    index.tsx            # Definição das rotas da aplicação
    guards/
      protect-routes.tsx # Proteção de rotas autenticadas

  pages/
    dashboard/           # Páginas do dashboard
    eventos/             # Páginas relacionadas a eventos e impulsos
    home/                # Página principal (landing/home)
    login/               # Fluxo de autenticação (login, signup, recuperação, OTP)
    usuarios/            # Páginas de perfil, configurações e histórico de usuário

  components/
    ui/                  # Componentes de UI baseados em Radix/Tailwind
    mapas/               # Componentes de mapas (Leaflet / React Leaflet)
    graficos/            # Componentes de gráficos
    swiper/              # Componentes de carrossel/slider
    ...                  # Header, sidebar, formulários, etc.

  domains/
    auth/                # Hooks e serviços de autenticação
    eventos/             # Hooks e serviços de eventos e impulsos
    usuarios/            # Hooks e serviços de usuários
    categorias/          # Hooks/serviços de categorias de eventos
    cidades/             # Hooks/serviços de cidades
    estados/             # Hooks/serviços de estados

  services/
    api.ts               # Instâncias Axios com baseURL da API
    interceptors.ts      # Interceptores de requisição (token JWT)
    geocoding.ts         # Serviços de geocoding
    reverseGeocoding.ts  # Serviços de reverse geocoding

  contexts/
    usuario-context.tsx  # Contexto global de usuário/autenticação

  hooks/                 # Hooks reutilizáveis (ex: use-form, use-mobile)
  utils/                 # Funções utilitárias (formatação, abreviação, etc.)
  @types/                # Tipagens TypeScript para domínios (eventos, usuários, etc.)
  assets/                # Assets estáticos (imagens, ícones)
```

---

## Sobre a API

### Dependência de API externa

Este frontend **depende de uma API HTTP externa** para funcionar corretamente.  
Toda a comunicação com a API é feita principalmente via Axios, através das instâncias `api` e `apiUpload`.

Se a API não estiver disponível ou estiver em outro endereço que não o configurado no código, as funcionalidades que dependem de dados remotos (login, listagem de eventos, impulsos, dados do usuário, etc.) não irão funcionar corretamente.

### Onde a URL da API está configurada

A URL base da API está configurada diretamente em:

- **Arquivo:** `src/services/api.ts`

```ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiUpload = axios.create({
  baseURL: "http://localhost:3000/",
  timeout: 10000,
});
```

Ou seja:

- A **baseURL** atual é `http://localhost:3000/` tanto para `api` quanto para `apiUpload`.
- Não há uso de variáveis de ambiente (`import.meta.env` ou `VITE_API_URL`) no código para a configuração da URL da API.
- A configuração é **hardcoded** (fixa) nesse arquivo.

### Interceptores e autenticação

O arquivo `src/services/interceptors.ts` adiciona um interceptor às instâncias `api` e `apiUpload`:

```ts
import { api, apiUpload } from "./api";

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Berear ${token}`;
  }
  return config;
});

apiUpload.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Berear ${token}`;
  }
  return config;
});
```

Pontos importantes:

- Antes de cada requisição, o interceptor lê o `token` do `localStorage`.
- Se houver token, adiciona `Authorization: Berear ${token}` ao header.
- O contexto de usuário (`src/contexts/usuario-context.tsx`) faz login via:
  - `api.post("/auth/login", { email, senha })`
  - Salva `token` em `window.localStorage`.

Isso reforça que o frontend espera que a API implemente endpoints como:

- `/auth/login`
- `/usuarios/me`
- `/eventos/`
- `/impulsos/me`
- `/auth/recuperar-senha`
- Entre outros, consumidos pelos serviços em `src/domains/**/services/*.ts`.

### Exemplos de como configurar a URL da API

**Importante:**  
Atualmente **não há** variáveis `.env` para a URL da API neste projeto e **nenhum uso de `VITE_API_URL`** foi encontrado no código.  
A forma de configurar a URL, hoje, é **editar diretamente `src/services/api.ts`**.

#### 1. Alterar a URL para outro backend

Se sua API estiver rodando, por exemplo, em `https://api.meuservidor.com`, você pode ajustar o arquivo `src/services/api.ts` assim:

```ts
export const api = axios.create({
  baseURL: "https://api.meuservidor.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiUpload = axios.create({
  baseURL: "https://api.meuservidor.com",
  timeout: 10000,
});
```

#### 2. Uso com a API local padrão

Para usar a API local na porta 3000 (como já está no código):

- Certifique-se de que sua API esteja rodando em: `http://localhost:3000/`
- Mantenha `baseURL` como está em `src/services/api.ts`.

Exemplo de chamada real usando essa configuração (já no código):

```ts
// src/domains/eventos/services/eventos.ts
const response = await api.get<Evento[]>(`/eventos/`, {
  params: {
    total: itemsPorPagina || 8,
    pagina,
    // ...
  },
});
```

```ts
// src/domains/auth/services/recuperar-senha.ts
const response = await api.post(`/auth/recuperar-senha`, { email }, { signal });
```

Esses caminhos (`/eventos/`, `/auth/recuperar-senha`, `/impulsos/me`, etc.) serão resolvidos com base na `baseURL` definida em `src/services/api.ts`.

### Configuração via .env (não existente no código)

- **Não há** no repositório, até o momento desta análise, qualquer uso de variáveis `.env` para a URL da API (`VITE_API_URL` ou similar).
- Se desejar migrar para configuração via `.env`, isso exigirá **alterações de código** (por exemplo, uso de `import.meta.env.VITE_API_URL`), que **não estão presentes atualmente**.

---

## Observações finais

- Este README descreve apenas o **frontend** do projeto, conforme solicitado.
- A API é um serviço externo, devendo ser iniciada e configurada separadamente.
- Para o frontend funcionar corretamente, a API deve estar disponível no endereço configurado em `src/services/api.ts` ou conforme você o editar.


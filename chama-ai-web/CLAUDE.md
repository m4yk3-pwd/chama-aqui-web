# CLAUDE.md

## Contexto do projeto
Front-end web do **ChamaAqui**, plataforma que aproxima clientes de prestadores de serviços locais (eletricistas, diaristas, encanadores, manicures, professores etc.). O cliente busca e compara prestadores por categoria, cidade, nota, preço e disponibilidade, vê o perfil e as avaliações e envia uma solicitação, que segue para o prestador pelo WhatsApp. Depois do serviço concluído, o cliente avalia.

- O sistema atua na **descoberta e comparação**. Não há pagamento online (RN13) nem agenda com reserva de horário (RN14): a disponibilidade é só informativa e filtro de busca.
- **Mobile first (RNF01):** o público acessa principalmente pelo celular. Toda tela nasce pensada para celular e se adapta a tablet e desktop.
- **Fluxo principal em poucos passos (RNF02):** buscar → comparar → solicitar.
- **Acessibilidade WCAG 2.1 AA (RNF03):** contraste, `alt` em imagens, rótulo em todo campo, navegação por teclado, `aria-label` em botões só com ícone.
- **Erros claros (RNF10):** nunca perder o que o usuário digitou em caso de falha; sempre mostrar mensagem compreensível.

### Fontes de verdade
- Back-end: `C:\Users\mayke\Desktop\chamaAqui\api\chama-aqui-api`
  - `CLAUDE.md` e `README.md`: arquitetura, regras e endpoints da API.
  - `docs/requisitos.pdf`: requisitos funcionais (RF), não funcionais (RNF) e regras de negócio (RN). **Respeite-os.** Decisões fora desse escopo: me consulte.
  - `docs/permissoes.md`: mapa de permissões (atenção: a foto do usuário é `PUT /usuarios/me/foto`, não `POST`).
- Contrato exato dos endpoints: Swagger em `http://localhost:8080/swagger-ui.html` e `/v3/api-docs` (com a API rodando). Em caso de dúvida sobre um campo, o OpenAPI e os DTOs do back vencem este arquivo.
- Identidade visual: `desing/barro/ChamaAqui_board_barro.png` (paleta, tipografia, ícones e telas de referência). Logos em `desing/barro/` e `src/assets/brand/`.

### Perfis
| Perfil | Pode |
|---|---|
| Visitante (sem login) | Buscar prestadores, ver perfis, avaliações e categorias (RN02) |
| `CLIENTE` | Solicitar serviço, cancelar, avaliar, favoritar, ver histórico de solicitações enviadas |
| `PRESTADOR` | Manter o perfil profissional e o portfólio, ver e concluir solicitações recebidas |
| `ADMINISTRADOR` | Gerenciar usuários, categorias e moderação. Não se cadastra pela tela: é criado pela API |

Cadastro público aceita só `CLIENTE` ou `PRESTADOR`. Visitante que tenta solicitar, avaliar ou favoritar vai para o login e volta para onde estava.

### Escopo do MVP
Implementado na API: cadastro/login, conta e foto, perfil completo do prestador, busca com filtros, solicitações com WhatsApp, avaliações, favoritos, gestão de categorias e usuários, moderação.
**Fora do MVP (não construir telas):** recuperação de senha por e-mail, chat interno, notificações, dashboard/relatórios do admin, profissionais em destaque, mapa. Se o board mostrar algo assim (ex.: "Profissionais em destaque"), use um endpoint existente (ex.: busca ordenada por `AVALIACAO`) ou me consulte.

## Tecnologias
- React 19 + TypeScript + Vite
- Material UI (`@mui/material`) + Emotion, tema próprio em `src/theme`
- Ícones: `lucide-react`, sempre via `<Icon />` do tema
- Fontes: `@fontsource/rubik` e `@fontsource/caveat`
- `react-router` para rotas
- `@tanstack/react-query` para dados do servidor (cache, loading, erro, paginação)
- `axios` para o cliente HTTP (interceptors de token)
- `react-hook-form` + `zod` (`@hookform/resolvers`) para formulários e validação

Fora dessa lista, **não adicione dependências sem me consultar**.

## Comandos
```bash
npm run dev       # http://localhost:5173 (a porta importa: é a única liberada no CORS da API)
npm run build     # tsc -b + vite build; sempre rode após alterações
npm run lint      # ESLint
```
- API local: `http://localhost:8080` (subir com `docker compose up -d` e `mvnw.cmd spring-boot:run` no projeto da API).
- URL da API em variável de ambiente `VITE_API_URL` (arquivo `.env.local`, fora do git; modelo em `.env.example`). Nunca escreva a URL direto no código.
- Pastas vazias da estrutura têm um `.gitkeep` para serem versionadas; apague-o quando a pasta receber o primeiro arquivo.

## Arquitetura

Organização **por módulo (domínio)**, espelhando os domínios da API. Cada módulo é dono das suas páginas, componentes, chamadas HTTP, hooks e tipos. O que é usado por dois ou mais módulos vai para `shared/`.

Fluxo de dados:
```
Page  →  hooks do módulo (React Query)  →  api do módulo  →  httpClient (axios)
(tela)        (cache/estado servidor)        (endpoints)         (token, erros)
```
- **Pages** montam a tela e ligam hooks a componentes. Sem chamada HTTP direta.
- **Components** são de apresentação: recebem dados e callbacks por props. Sem chamada HTTP.
- **Hooks** (`useXxx`) encapsulam `useQuery`/`useMutation`, query keys e invalidação de cache.
- **api** (`xxxApi.ts`) só faz a chamada e devolve os dados tipados. Uma função por endpoint.
- **httpClient** único em `src/shared/api`: base URL, token, refresh e normalização de erro.

### Estrutura de pastas
```
src/
├── main.tsx                     # monta providers e o app
├── app/
│   ├── App.tsx
│   ├── providers/               # ThemeProvider, QueryClientProvider, AuthProvider, Router
│   ├── router/                  # definição de rotas + guards (RotaPrivada, RotaPorPerfil)
│   └── layouts/                 # LayoutPublico, LayoutCliente, LayoutPrestador, LayoutAdmin
│
├── theme/                       # tema MUI (cores, tipografia, espaçamento, ícones)
│
├── modules/
│   └── <dominio>/               # auth, usuario, prestador, busca, solicitacao,
│       │                        # avaliacao, favorito, categoria, localizacao, admin
│       ├── api/
│       │   └── xxxApi.ts
│       ├── hooks/
│       │   └── useXxx.ts
│       ├── components/
│       │   └── NomeComponente/
│       │       ├── NomeComponente.tsx
│       │       └── NomeComponenteStyles.tsx
│       ├── pages/
│       │   └── NomePagina/
│       │       ├── NomePagina.tsx
│       │       └── NomePaginaStyles.tsx
│       ├── schemas/             # schemas zod dos formulários
│       └── types.ts             # tipos espelhando os DTOs da API
│
├── shared/
│   ├── api/                     # httpClient, tratamento de erro, tipos Page<T> e ErrorMessage
│   ├── components/              # componentes genéricos (AvatarIniciais, NotaEstrelas, Paginacao, EstadoVazio...)
│   ├── hooks/
│   ├── utils/                   # formatação (moeda, data, telefone), iniciais do nome etc.
│   └── types/
│
└── assets/
    └── brand/                   # logos e ícone do ChamaAqui
```
- Ao criar a primeira pasta/camada nova que não esteja descrita aqui, me consulte sobre nome e organização.
- Um módulo não importa arquivos internos de outro. Se precisar compartilhar, mova para `shared/` ou exporte pelo `index.ts` do módulo.
- Imports relativos curtos; se começarem a ficar longos (`../../../`), proponha um alias `@/` antes de criar.

### Rotas sugeridas (alinhadas às telas do board)
| Rota | Acesso | Tela |
|---|---|---|
| `/` | Público | Início: hero com busca, categorias, prestadores bem avaliados |
| `/buscar` | Público | Resultados com filtros (query string reflete os filtros) |
| `/prestadores/:id` | Público | Perfil público: sobre, serviços, avaliações, fotos, botão solicitar |
| `/entrar`, `/cadastro` | Público (só deslogado) | Login e cadastro |
| `/minha-conta` | Autenticado | Dados, senha, foto, excluir conta |
| `/meus-pedidos` | CLIENTE | Solicitações enviadas (abas por status) e avaliação |
| `/favoritos` | CLIENTE | Favoritos |
| `/prestador/perfil` | PRESTADOR | Editar perfil profissional e portfólio |
| `/prestador/solicitacoes` | PRESTADOR | Solicitações recebidas |
| `/admin/...` | ADMINISTRADOR | Usuários, categorias, moderação |

Os filtros da busca ficam na URL (`useSearchParams`), para o usuário poder voltar, recarregar e compartilhar.

## Integração com a API

### Autenticação (JWT)
- `POST /auth/login` → `TokenResponseDTO { accessToken, refreshToken, tipo, expiraEmSegundos }`. Access token dura 15 min, refresh 7 dias.
- Rotas protegidas: header `Authorization: Bearer <accessToken>`.
- **Perfil e id do usuário vêm do access token**, não de um endpoint: decodifique o payload do JWT (`sub` = id do usuário, `email`, `authorities` contém `ROLE_CLIENTE`, `ROLE_PRESTADOR` ou `ROLE_ADMINISTRADOR`). Os dados de exibição (nome, foto) vêm de `GET /usuarios/me`. A decodificação é só para a interface; quem garante a permissão é a API.
- Armazenamento: access token em memória (estado do `AuthProvider`); refresh token em `localStorage` para manter a sessão ao recarregar.
- Em **401** numa rota protegida: chamar `POST /auth/refresh` **uma única vez** (requisições simultâneas esperam o mesmo refresh), repetir a requisição original; se o refresh falhar, limpar a sessão e mandar para `/entrar`.
- **Não envie o token em rotas públicas** (`GET /prestadores`, `/categorias`, `/estados`, `/tipos-contato`, `POST /auth/*`): a API valida qualquer token enviado e um token expirado gera 401 mesmo em rota pública.
- Logout: `POST /auth/logout` (só responde 204, a API é stateless) e **o front descarta os tokens** e limpa o cache do React Query.
- Conta `SUSPENSA` ou `EXCLUIDA`: login e refresh respondem 403; mostrar mensagem clara.

### Paginação
Listagens recebem `page` (começa em 0), `size` (máx. 100) e `sort`, e respondem:
```ts
interface Page<T> {
  content: T[];
  page: { size: number; number: number; totalElements: number; totalPages: number };
}
```

### Erros
Todo erro vem neste formato; o `httpClient` o normaliza e os formulários mapeiam `details` para os campos:
```ts
interface ErrorMessage {
  code: number;
  status: string;
  message: string;
  details?: { field: string; message: string }[];
}
```
| Código | Tratamento no front |
|---|---|
| 400 | Mostrar `details` nos campos do formulário; sem `details`, mostrar `message` |
| 401 | Tentar refresh; se falhar, ir para o login |
| 403 | Mensagem de acesso negado / conta suspensa |
| 404 | Estado "não encontrado" (também acontece com recurso de outro usuário) |
| 409 | Mensagem no campo (ex.: e-mail já cadastrado) |
| 503 | Upload indisponível no momento |

Use as mensagens que a API devolve (já estão em português). Erro de rede: mensagem genérica com opção de tentar de novo.

### Endpoints
**Autenticação**
| Método | Rota | Acesso | Uso |
|---|---|---|---|
| POST | `/auth/cadastro` | Público | `{ nome, email, senha (8–72), telefone?, tipoPerfil: 'CLIENTE' \| 'PRESTADOR', aceiteTermos: true }` |
| POST | `/auth/login` | Público | `{ email, senha }` → tokens |
| POST | `/auth/refresh` | Público | `{ refreshToken }` → novo par |
| POST | `/auth/logout` | Autenticado | Encerra a sessão |

**Minha conta**
| Método | Rota | Uso |
|---|---|---|
| GET | `/usuarios/me` | `{ id, nome, email, telefone, fotoUrl, status, criadoEm }` |
| PUT | `/usuarios/me` | Atualiza nome, e-mail, telefone |
| PATCH | `/usuarios/me/senha` | Troca a senha (exige a atual) |
| PUT | `/usuarios/me/foto` | `multipart/form-data`; JPEG/PNG/WebP até 5 MB |
| DELETE | `/usuarios/me/foto` | Remove a foto |
| DELETE | `/usuarios/me` | Exclui a conta (pedir confirmação) |

**Catálogos (públicos)**
| Método | Rota | Uso |
|---|---|---|
| GET | `/categorias`, `/categorias/{id}` | `{ id, nome, slug, descricao, icone, ativa }` |
| GET | `/estados` | `{ id, codigoIbge, sigla, nome }` |
| GET | `/estados/{sigla}/cidades` | `{ id, codigoIbge, nome, uf }` |
| GET | `/tipos-contato` | `{ codigo, nome, icone }` (WhatsApp, telefone...) |

**Prestadores**
| Método | Rota | Acesso | Uso |
|---|---|---|---|
| GET | `/prestadores` | Público | Busca paginada → `PrestadorResumoDTO { id, nomeProfissional, fotoUrl, cidade, notaMedia, totalAvaliacoes, categorias: string[], menorPreco, distanciaKm }` |
| GET | `/prestadores/{id}` | Público | `PerfilPrestadorResponseDTO` (perfil completo: categorias, regiões, contatos com `link`, serviços, fotos, disponibilidades) |
| GET | `/prestadores/{id}/avaliacoes` | Público | Avaliações paginadas `{ id, nota, comentario, autor, servicoTitulo, avaliadaEm }` |
| GET | `/prestadores/me` | PRESTADOR | O próprio perfil (404 se ainda não criou) |
| PUT | `/prestadores/me` | PRESTADOR | Cria/substitui o perfil inteiro (ver abaixo) |
| POST | `/prestadores/me/fotos` | PRESTADOR | Adiciona foto ao portfólio (multipart) |
| DELETE | `/prestadores/me/fotos/{fotoId}` | PRESTADOR | Remove foto |

Filtros de `GET /prestadores` (todos opcionais): `termo`, `categoriaId`, `cidadeId`, `latitude` + `longitude` + `distanciaMaximaKm`, `notaMinima`, `precoMaximo`, `dia` (`DOMINGO`…`SABADO`), `horario` (`HH:mm`), `ordenacao` (`AVALIACAO` | `PRECO` | `DISTANCIA` | `NOME`), `page`, `size`.

`PUT /prestadores/me` exige: `nomeProfissional`, `cidadeId`, ao menos 1 `categoriaIds` (máx. 10, só ativas), ao menos 1 `regiaoCidadeIds` (máx. 50) e ao menos 1 `contatos` (máx. 10). Opcionais: `descricao` (até 2000), `anosExperiencia` (0–80), `latitude`, `longitude`, `raioAtendimentoKm`, `servicos` (máx. 30, com `precoAPartirDe` e `unidadePreco`), `disponibilidades` (máx. 21, `{ dia, horaInicio, horaFim }` em `HH:mm`). Prestador sem categoria, região e contato **não aparece na busca** (RN03): deixe isso claro na tela de edição.

**Solicitações**
| Método | Rota | Acesso | Uso |
|---|---|---|---|
| POST | `/solicitacoes` | CLIENTE | `{ prestadorId, servicoId?, descricao }` → resposta com `linkWhatsapp` |
| GET | `/solicitacoes/enviadas` | CLIENTE | Histórico do cliente (paginado) |
| PATCH | `/solicitacoes/{id}/cancelar` | CLIENTE | Cancela (só se `SOLICITADA`) |
| GET | `/solicitacoes/recebidas` | PRESTADOR | Solicitações recebidas (paginado) |
| PATCH | `/solicitacoes/{id}/concluir` | PRESTADOR | Marca como concluída |
| GET | `/solicitacoes/{id}` | Cliente ou prestador da solicitação | Detalhe |

Status: `SOLICITADA` → `CONCLUIDA` (prestador) ou `CANCELADA` (cliente). Só `CONCLUIDA` pode ser avaliada.
Ao criar, abrir `linkWhatsapp` em nova aba (`window.open(link, '_blank', 'noopener')`); se vier `null`, mostrar os outros contatos do prestador.
Os dados de contato do cliente só aparecem para o prestador numa solicitação (RN11).

**Avaliações e favoritos (CLIENTE)**
| Método | Rota | Uso |
|---|---|---|
| POST | `/avaliacoes` | `{ solicitacaoId, nota (1–5, inteira), comentario? (até 1000) }`; uma por solicitação |
| GET | `/favoritos` | Lista paginada `{ prestador: PrestadorResumoDTO, favoritadoEm }` |
| GET | `/favoritos/ids` | Ids dos prestadores favoritados (`string[]`), para marcar o coração na busca e no perfil |
| PUT | `/favoritos/{prestadorId}` | Favorita (idempotente) |
| DELETE | `/favoritos/{prestadorId}` | Desfavorita |

**Administração (ADMINISTRADOR)**
| Método | Rota | Uso |
|---|---|---|
| GET | `/admin/usuarios`, `/admin/usuarios/{id}` | Busca e detalhe |
| PATCH | `/admin/usuarios/{id}/suspender` \| `/reativar` | Status da conta |
| GET | `/admin/categorias` | Todas, inclusive inativas |
| POST / PUT | `/categorias`, `/categorias/{id}` | Criar / editar |
| PATCH | `/categorias/{id}/ativar` \| `/desativar` | Status |
| PATCH | `/admin/avaliacoes/{id}/remover` \| `/restaurar` | Moderação (com motivo) |
| PATCH | `/admin/prestadores/{id}/remover` \| `/restaurar` | Moderação (com motivo) |
| GET | `/admin/moderacoes` | Histórico paginado |

### Tipos
- Tipos em `modules/<dominio>/types.ts`, com **os mesmos nomes de campos dos DTOs** (`nomeProfissional`, `notaMedia`, `precoAPartirDe`...). Nada de renomear na fronteira.
- `UUID` → `string`; `BigDecimal` → `number`; `LocalDateTime` → `string` ISO (formatar só na exibição); enums → união de strings literais (`'SOLICITADA' | 'CONCLUIDA' | 'CANCELADA'`).
- Campos opcionais da API são `| null` no tipo, não `?`.

## Estilização e UI
- **Toda estilização de componente é feita por styled components** (`styled` de `@mui/material/styles`), para deixar o componente mais semântico: o JSX mostra o que cada parte **é** (`<CardPrestador>`, `<Cabecalho>`, `<ListaServicos>`), e não como ela é estilizada.
- Os styled components ficam **sempre** em `NomeComponenteStyles.tsx`, na mesma pasta do `NomeComponente.tsx`, e são importados por ele. Nunca declarar `styled` dentro do arquivo do componente.
- **Não usar `sx`**, `style` inline, `className` com CSS nem arquivos `.css`.
- Nomeie cada styled pelo papel que ele tem na tela, em português (`Container`, `Titulo`, `AreaAcoes`, `FotoPerfil`), nunca pela aparência (`DivVermelha`, `Box2`).

```tsx
// CardPrestador/CardPrestadorStyles.tsx
export const Card = styled('article')(({ theme }) => ({
  padding: theme.spacing(theme.space.md),
  borderRadius: theme.radius.xl,
  backgroundColor: theme.palette.background.paper,
}))

export const Nome = styled(Typography)(({ theme }) => ({
  fontWeight: theme.fontWeights.semibold,
}))

// CardPrestador/CardPrestador.tsx
import { Card, Nome } from './CardPrestadorStyles'

export function CardPrestador({ prestador }: CardPrestadorProps) {
  return (
    <Card>
      <Nome variant="h5">{prestador.nomeProfissional}</Nome>
    </Card>
  )
}
```
- **Nenhum valor literal** de cor, fonte, tamanho, espaçamento, raio ou sombra nos componentes: tudo vem do tema.
  - Cores: `theme.palette.*` (`primary` terracota, `secondary` petróleo, `accent` mostarda, `neutral`, `success`, `error`, `status.<concluida|pendente|recusada|cancelada|verificado|destaque>`).
  - Espaço: `theme.spacing(theme.space.md)` (base 8px).
  - Outros: `theme.radius.*`, `theme.sizes.*`, `theme.elevation.*`, `theme.fontWeights.*`, `theme.fontFamilies.*`.
  - Faltou um valor? Adicione primeiro em `src/theme` (`colors.ts`, `typography.ts`, `spacing.ts`) e só então use.
- Props do MUI só para comportamento (`variant`, `color`, `size`, `component`, `disabled`), não para estilo.
- Textos com `<Typography variant="...">` usando as variantes do tema (`h1`–`h6`, `body1`, `body2`, `caption`, `handwritten`).
- **Ícones só via `<Icon name="..." />`** de `src/theme`. Ícone novo: adicionar ao mapa em `src/theme/icons.ts` com nome semântico em português. Nunca importar de `lucide-react` direto.
- Responsividade com `theme.breakpoints.up/down` dentro do `styled`, começando pelo celular.
- Componentes de UI recorrentes do board (card de prestador, chip de status, nota com estrelas, avatar com iniciais, barra de busca) devem virar componentes reutilizáveis em `shared/components` ou no módulo dono, não ser copiados entre telas.

## Convenções de código
- Nomes em **português** e descritivos, como no back-end (`buscarPrestadores`, `useSolicitacoesEnviadas`, `CardPrestador`). Termos técnicos consagrados podem ficar em inglês (`props`, `hook`, `provider`).
- Componentes e páginas em `PascalCase`, um componente por arquivo, `export function` nomeado.
- Hooks começam com `use`. Funções da API são verbos (`buscarPrestadores`, `criarSolicitacao`).
- **Sem comentários no código**: código autoexplicativo por nomes.
- TypeScript estrito: sem `any`; tipar props, retornos da API e formulários.
- Formulários: `react-hook-form` + schema `zod` com as mesmas regras de validação da API (tamanhos, obrigatórios) e mensagens em português; erros 400/409 da API caem nos campos.
- Estados de tela: toda tela com dados trata **carregando**, **erro** (com tentar de novo) e **vazio**.
- Ações destrutivas (cancelar solicitação, excluir conta, remover foto) pedem confirmação.
- Feedback de sucesso/erro de ações com um padrão único (ex.: snackbar central), não `alert`.
- Evitar duplicação: antes de criar, procure se já existe componente, hook ou util equivalente.

## Regras de desenvolvimento
- Antes de modificar, analise a implementação existente e siga os padrões já usados.
- Não modifique funcionalidades fora do escopo pedido.
- Não altere a API a partir deste projeto. Se o front precisar de algo que a API não oferece, me avise.
- Depois de qualquer alteração, rode `npm run build` e `npm run lint`.

## Git
- Nunca commite nada: deixe os commits para mim.
- Não adicionar coautoria automática do Claude.

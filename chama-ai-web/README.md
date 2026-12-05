<p align="center">
  <img src="src/assets/brand/ChamaAqui_logo.svg" alt="ChamaAqui" width="240" />
</p>

# ChamaAqui Web

Front-end web do **ChamaAqui**, plataforma que aproxima clientes de prestadores de serviços locais (eletricistas, diaristas, encanadores, manicures, professores particulares etc.).

O sistema atua na **descoberta e comparação**: o cliente encontra e compara prestadores por categoria, cidade, nota, preço e disponibilidade, vê o perfil e as avaliações e envia uma solicitação, que segue para o prestador pelo WhatsApp. Depois do serviço concluído, o cliente avalia.

> Não há pagamento online nem agenda com reserva de horário: valores e detalhes são combinados diretamente entre cliente e prestador, e a disponibilidade é apenas informativa e filtro de busca.

## Sumário
- [Tecnologias](#tecnologias)
- [Como rodar](#como-rodar)
- [Perfis de acesso](#perfis-de-acesso)
- [Fluxo principal](#fluxo-principal)
- [Visão do visitante](#visão-do-visitante)
- [Visão do cliente](#visão-do-cliente)
- [Visão do prestador](#visão-do-prestador)
- [Visão do administrador](#visão-do-administrador)
- [Capturas de tela](#capturas-de-tela)
- [Rotas](#rotas)
- [Arquitetura](#arquitetura)
- [Integração com a API](#integração-com-a-api)
- [Padrões do projeto](#padrões-do-projeto)
- [Fora do escopo desta versão](#fora-do-escopo-desta-versão)

## Tecnologias
| Uso | Biblioteca |
|---|---|
| Base | React 19, TypeScript, Vite |
| Interface | Material UI + Emotion (tema próprio em `src/theme`) |
| Ícones | lucide-react (sempre via `<Icon />` do tema) |
| Fontes | Rubik e Caveat (`@fontsource`) |
| Rotas | react-router |
| Dados do servidor | @tanstack/react-query |
| HTTP | axios |
| Formulários | react-hook-form + zod |

## Como rodar

### Pré-requisitos
- Node.js 20+
- API do ChamaAqui (projeto `chama-aqui-api`) rodando em `http://localhost:8080`. No projeto da API:
  ```bash
  docker compose up -d
  mvnw.cmd spring-boot:run
  ```

### Configuração
Crie um arquivo `.env.local` na raiz (fora do git) com a URL da API:
```env
VITE_API_URL=http://localhost:8080
```

### Comandos
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # checagem de tipos + build de produção
npm run lint      # ESLint
npm run preview   # serve o build localmente
```
> Use a porta **5173**: é a única liberada no CORS da API.

## Perfis de acesso
| Perfil | O que pode fazer |
|---|---|
| Visitante | Buscar prestadores, ver perfis, avaliações e categorias |
| Cliente | Tudo do visitante + solicitar serviço, cancelar, avaliar, favoritar e ver o histórico de pedidos |
| Prestador | Manter o perfil profissional e o portfólio, ver e concluir solicitações recebidas |
| Administrador | Gerenciar usuários e categorias e moderar avaliações e perfis |

O cadastro público aceita apenas **Cliente** ou **Prestador**. Contas de administrador são criadas diretamente pela API.

## Fluxo principal
O fluxo central foi pensado para ser concluído em poucos passos, principalmente pelo celular:

```
 Buscar  ──►  Comparar  ──►  Solicitar  ──►  Prestador conclui  ──►  Cliente avalia
(início ou    (resultados,   (descrição +     (solicitações          (nota de 1 a 5
 /buscar)      perfil)        WhatsApp)        recebidas)              + comentário)
```

Ciclo de vida de uma solicitação:
```
SOLICITADA ──► CONCLUIDA  (marcada pelo prestador; pode ser avaliada uma vez)
     │
     └──────► CANCELADA   (pelo cliente, enquanto não estiver concluída)
```

## Visão do visitante
1. **Início (`/`)**: busca por termo e cidade, grade de categorias e prestadores mais bem avaliados.
2. **Resultados (`/buscar`)**: filtros por categoria, cidade, nota mínima, preço máximo, dia e horário de atendimento, com ordenação por avaliação, preço ou nome. Os filtros ficam na URL, então a busca pode ser recarregada, voltada e compartilhada.
3. **Perfil do prestador (`/prestadores/:id`)**: abas *Sobre*, *Serviços*, *Avaliações* e *Fotos*, com contatos, regiões atendidas e disponibilidade.
4. Ao tentar **solicitar** ou **favoritar**, o visitante é levado ao login e, depois de entrar, volta para onde estava.

## Visão do cliente
- **Solicitar serviço**: no perfil do prestador, escolhe o serviço (opcional) e descreve o que precisa. A solicitação é registrada e o WhatsApp do prestador abre em nova aba com a mensagem pronta. Se o prestador não tiver WhatsApp, os outros contatos são exibidos.
- **Meus pedidos (`/meus-pedidos`)**: abas *Em andamento*, *Concluídos* e *Cancelados*.
  - Pedido em andamento pode ser **cancelado** (com confirmação).
  - Pedido concluído pode ser **avaliado** uma única vez (nota inteira de 1 a 5 e comentário opcional).
- **Favoritos (`/favoritos`)**: lista dos prestadores salvos. O coração aparece marcado na busca e no perfil.
- **Minha conta (`/minha-conta`)**: editar nome, e-mail e telefone, trocar senha, enviar ou remover foto e excluir a conta.

## Visão do prestador
- **Meu perfil profissional (`/prestador/perfil`)**: cria ou edita o perfil com
  - identificação (nome profissional, descrição, anos de experiência);
  - atuação (cidade, categorias e regiões atendidas);
  - contatos (WhatsApp, telefone etc.);
  - serviços com preço “a partir de” e unidade;
  - dias e horários de atendimento;
  - portfólio de fotos.

  > O prestador **só aparece na busca** depois de informar ao menos uma categoria, uma região de atuação e uma forma de contato. A tela de edição avisa quando o perfil ainda não está completo.
- **Solicitações recebidas (`/prestador/solicitacoes`)**: abas por status, com os dados de contato do cliente (visíveis apenas para o prestador da solicitação). Ao finalizar o serviço, o prestador **marca como concluída** (com confirmação).
- **Minha conta (`/minha-conta`)**: mesmas opções do cliente.

## Visão do administrador
Acessível pelo menu da conta, com navegação própria (`LayoutAdmin`):
- **Usuários (`/admin/usuarios`)**: busca de contas e **suspensão/reativação**. Conta suspensa não consegue entrar nem renovar a sessão.
- **Categorias (`/admin/categorias`)**: lista com as inativas, **criação, edição, ativação e desativação**. Só categorias ativas aparecem para clientes e prestadores.
- **Moderação**:
  - no **perfil público** de um prestador, o administrador vê botões para **remover o perfil** e **remover avaliações**, sempre informando o motivo;
  - em **Histórico de moderação (`/admin/moderacao`)** ficam todas as ações, com a opção de **restaurar** o conteúdo removido.

## Capturas de tela
As imagens ficam em [`docs/prints/`](docs/prints). Para trocar uma captura, basta salvar o novo arquivo com o mesmo nome.

### Visitante
| Início | Resultados da busca | Perfil do prestador |
|:---:|:---:|:---:|
| ![Página inicial com busca, categorias e prestadores bem avaliados](docs/prints/inicio.png) | ![Resultados da busca com filtros](docs/prints/busca.png) | ![Perfil público do prestador](docs/prints/perfil-prestador.png) |

| Login | Cadastro |
|:---:|:---:|
| ![Tela de login](docs/prints/login.png) | ![Tela de cadastro com escolha de perfil](docs/prints/cadastro.png) |

### Cliente
| Solicitar serviço | Meus pedidos | Avaliação |
|:---:|:---:|:---:|
| ![Diálogo de solicitação de serviço](docs/prints/solicitar-servico.png) | ![Lista de pedidos por status](docs/prints/meus-pedidos.png) | ![Diálogo de avaliação do serviço](docs/prints/avaliacao.png) |

| Favoritos | Minha conta |
|:---:|:---:|
| ![Lista de prestadores favoritos](docs/prints/favoritos.png) | ![Dados da conta, senha e foto](docs/prints/minha-conta.png) |

### Prestador
| Perfil profissional | Portfólio | Solicitações recebidas |
|:---:|:---:|:---:|
| ![Edição do perfil profissional](docs/prints/editar-perfil.png) | ![Edição do portfólio de fotos](docs/prints/portfolio.png) | ![Solicitações recebidas por status](docs/prints/solicitacoes-recebidas.png) |

### Administrador
| Usuários | Categorias | Moderação |
|:---:|:---:|:---:|
| ![Gestão de usuários](docs/prints/admin-usuarios.png) | ![Gestão de categorias](docs/prints/admin-categorias.png) | ![Histórico de moderação](docs/prints/admin-moderacao.png) |

## Rotas
| Rota | Acesso | Tela |
|---|---|---|
| `/` | Público | Início |
| `/buscar` | Público | Resultados com filtros |
| `/prestadores/:id` | Público | Perfil público do prestador |
| `/entrar`, `/cadastro` | Só deslogado | Login e cadastro |
| `/minha-conta` | Autenticado | Dados da conta |
| `/meus-pedidos` | Cliente | Solicitações enviadas e avaliação |
| `/favoritos` | Cliente | Prestadores favoritos |
| `/prestador/perfil` | Prestador | Edição do perfil profissional e portfólio |
| `/prestador/solicitacoes` | Prestador | Solicitações recebidas |
| `/admin/usuarios` | Administrador | Gestão de usuários |
| `/admin/categorias` | Administrador | Gestão de categorias |
| `/admin/moderacao` | Administrador | Histórico de moderação |

As rotas são protegidas por `RotaPrivada` (exige login), `RotaPorPerfil` (exige o perfil certo) e `RotaVisitante` (só para quem não está logado).

## Arquitetura
Organização **por módulo (domínio)**, espelhando a API. Cada módulo é dono das suas páginas, componentes, hooks, chamadas HTTP, schemas e tipos; o que é usado por mais de um módulo fica em `shared/`.

```
src/
├── app/            # providers, rotas e guards, layouts
├── theme/          # tema MUI: cores, tipografia, espaçamento, ícones
├── modules/
│   ├── auth/         # login, cadastro, sessão
│   ├── usuario/      # minha conta
│   ├── busca/        # início e resultados
│   ├── prestador/    # perfil público e edição do perfil
│   ├── solicitacao/  # pedidos enviados e recebidos
│   ├── avaliacao/    # avaliações
│   ├── favorito/     # favoritos
│   ├── categoria/    # catálogo de categorias
│   ├── localizacao/  # estados e cidades
│   └── admin/        # usuários, categorias e moderação
├── shared/         # httpClient, componentes, hooks e utils genéricos
└── assets/brand/   # logos
```

Fluxo de dados:
```
Page  ──►  hook do módulo (React Query)  ──►  api do módulo  ──►  httpClient (axios)
(tela)       (cache, loading, erro)            (um endpoint)       (token, refresh, erros)
```

## Integração com a API
- **Autenticação JWT**: o access token (15 min) fica em memória e o refresh token (7 dias) no `localStorage`, para manter a sessão ao recarregar. O perfil e o id do usuário são lidos do próprio token.
- **Renovação automática**: em um `401`, o `httpClient` chama `/auth/refresh` uma única vez (requisições simultâneas aguardam o mesmo refresh) e repete a requisição. Se falhar, a sessão é encerrada e o usuário vai para o login.
- **Rotas públicas** (busca, perfis, catálogos, `/auth/*`) são chamadas **sem token**.
- **Erros** chegam no formato `{ code, status, message, details }`. Os `details` de validação (400/409) aparecem nos campos do formulário, sem apagar o que o usuário digitou.
- **Paginação**: listagens usam `page`, `size` e `sort` e respondem `Page<T>`.

A documentação completa dos endpoints fica no Swagger da API: `http://localhost:8080/swagger-ui.html`.

## Padrões do projeto
- **Mobile first** e acessibilidade (WCAG 2.1 AA): rótulos em todos os campos, `alt` em imagens, `aria-label` em botões só com ícone e navegação por teclado.
- **Estilização só com styled components** do MUI, em arquivos `NomeComponenteStyles.tsx`, usando apenas valores do tema (sem `sx`, CSS ou valores literais).
- **Nomes em português**, como no back-end (`buscarPrestadores`, `useSolicitacoesEnviadas`, `CardPrestador`).
- Toda tela com dados trata **carregando**, **erro** (com tentar de novo) e **vazio**.
- Ações destrutivas pedem **confirmação**, e o feedback de sucesso e erro é dado por uma notificação central.
- Formulários com **react-hook-form + zod**, com as mesmas regras de validação da API.

Mais detalhes das convenções estão em [`CLAUDE.md`](CLAUDE.md).

## Fora do escopo desta versão
Recuperação de senha por e-mail, chat interno, notificações, painel com relatórios do administrador, visualização em mapa, agenda com reserva de horário e pagamento online.

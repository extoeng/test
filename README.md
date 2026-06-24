# Handoff: EXTOAPP — Hub de Aplicativos do Colaborador

## Overview
O **EXTOAPP** é o portal de entrada dos colaboradores da Exto (Incorporação e Construção). Funciona como um *launcher* de aplicativos internos: ao logar, o colaborador vê — de acordo com seu perfil de acesso — os aplicativos que pode abrir, organizados por categoria, com busca, favoritos, atalhos recentes e comunicados.

Esta é a tela inicial (dashboard/home) do hub. Ela não inclui ainda a tela de login nem o motor de permissões — a UI já está preparada para ambos (ver "Próximos passos").

## About the Design Files
Os arquivos deste pacote são **referências de design feitas em HTML** — um protótipo que demonstra a aparência e o comportamento pretendidos, **não** código de produção para copiar diretamente.

A tarefa é **recriar este design no ambiente/codebase de destino** (React, Vue, Angular, etc.), usando os padrões, biblioteca de componentes e design system já estabelecidos lá. Se ainda não existir um ambiente, escolha o framework mais apropriado para o projeto e implemente o design nele.

> Nota técnica sobre o formato: o arquivo `EXTOAPP.dc.html` é um "Design Component" — um HTML único e auto-contido com um pequeno runtime. A **lógica** (dados, estado, handlers) está numa classe `class Component extends DCLogic`, e o **markup** usa diretivas próprias (`<sc-for>`, `<sc-if>`, holes `{{ ... }}`). Trate isso como pseudocódigo legível: a estrutura, os estilos inline e a lógica são todos diretamente traduzíveis para componentes do seu framework.

## Fidelity
**Alta fidelidade (hifi).** Cores, tipografia, espaçamentos, raios, sombras e interações são finais e devem ser recriados fielmente usando as bibliotecas/padrões do codebase de destino.

---

## Design Tokens

### Cores
| Token | Hex | Uso |
|---|---|---|
| `ink` | `#262524` | Texto principal, avatares escuros |
| `ink-soft` | `#33312E` | Texto em chips |
| `text-muted` | `#6E6B67` | Texto secundário / nav inativo |
| `text-muted-2` | `#7C776F` | Descrições de cards |
| `text-faint` | `#9A958D` / `#A8A29A` | Datas, contadores, placeholders auxiliares |
| `label` | `#8A857E` | Títulos de seção (uppercase) |
| `label-2` | `#B6B0A7` | Labels da sidebar (MENU/CATEGORIAS) |
| `icon-default` | `#3C3A37` | Ícones dentro dos tiles |
| `icon-inactive` | `#9C978F` | Ícones de nav inativos |
| `star-empty` | `#CBC6BE` | Estrela não-favoritada |
| **`accent`** (marca) | `#AE3A23` | Vermelho-tijolo da Exto: ações primárias, ativo, favoritos, dot de notificação |
| `accent-tint` | `rgba(174,58,35,.08)` | Fundo de item de nav ativo |
| `accent-tint-2` | `rgba(174,58,35,.10)` | Fundo de pill/badge de acento |
| `accent-focus` | `rgba(174,58,35,.12)` | Glow de foco do input |
| `bg-app` | `#F4F3F1` | Fundo geral / header |
| `surface` | `#FFFFFF` | Sidebar, cards, banner |
| `tile-bg` | `#F4F2EE` | Fundo do tile de ícone / hover |
| `border` | `#EAE7E2` | Bordas de cards/sidebar |
| `border-2` | `#E2DFD9` | Borda do input, divisores |
| `border-3` | `#E7E4DF` | Divisor de header / linha de seção |
| `border-hover` | `#D6D1C9` | Borda de card em hover |
| `avatar-bg` | `#2E2C2A` | Fundo de avatar com iniciais |

### Cores de status (badges)
| Status | Texto | Fundo |
|---|---|---|
| `ok` (ex.: "Atualizado hoje") | `#2F7D5B` | `rgba(47,125,91,.10)` |
| `warn` (ex.: "2 em análise") | `#9A6A12` | `rgba(154,106,18,.12)` |
| `accent` (ex.: "1 aberto", "Novo informe") | `#AE3A23` | `rgba(174,58,35,.10)` |

### Tipografia
- **Títulos / estrutura:** `Archivo` (Google Fonts) — pesos 500, 600, 700.
- **Corpo / UI:** `Hanken Grotesk` (Google Fonts) — pesos 400, 500, 600, 700.
- Escala observada:
  - Título do banner (`h2`): Archivo 600, 19px, line-height 1.3
  - Nome do app (card): Archivo 600, 15.5px, line-height 1.2
  - Saudação (topbar): Archivo 600, 15px
  - Nome do usuário (sidebar): Archivo 600, 14px
  - Iniciais avatar: Archivo 600, 13–14px
  - Labels de seção (uppercase): Archivo 600, 13px, letter-spacing .08em, text-transform uppercase
  - Labels da sidebar: Archivo 600, 11px, letter-spacing .13em, uppercase
  - "Portal do Colaborador": Archivo 600, 10px, letter-spacing .16em, uppercase
  - Itens de nav: Hanken Grotesk 500, 14px
  - Descrição do card: Hanken Grotesk 400, 13px, line-height 1.45
  - Texto do banner (`p`): Hanken Grotesk 400, 14px, line-height 1.5
  - Input de busca: Hanken Grotesk 400, 14px
  - Badges: Hanken Grotesk 500, 11.5px
  - Datas/contadores: Hanken Grotesk 400/500, 12–12.5px

### Espaçamento / raios / sombras
- Raio de cards de app: `16px` · banner: `14px` · tiles de ícone: `12px` · chips/recentes: `12px` · botões/inputs: `11px` · pills/badges: `20px` · nav items: `10px` · avatar: `50%`.
- Padding de card de app: `18px` (confortável) / `14px` (compacto — tweak de densidade).
- Gap do grid de apps: `16px` (confortável) / `12px` (compacto).
- Grid de apps: `repeat(auto-fill, minmax(244px, 1fr))`.
- Sombra de hover de card: `0 12px 30px -14px rgba(38,37,36,.22)` + `translateY(-3px)`.
- Sombra de hover de chip recente: `0 8px 20px -12px rgba(38,37,36,.2)` + `translateY(-2px)`.
- Sombra do toast: `0 16px 36px -10px rgba(0,0,0,.45)`.
- Largura da sidebar: `264px`. Altura do header: `70px`. Largura máx. do conteúdo: `1180px` (centralizado). Largura máx. do input de busca: `520px`.

---

## Screens / Views

### Tela: Hub / Início (única tela do protótipo)
**Purpose:** ponto de entrada — o colaborador encontra e abre seus aplicativos.

**Layout geral:** flex horizontal de altura total (`100vh`, `overflow:hidden`).
- **Coluna esquerda — Sidebar** (`264px`, fixa): logo + nav + cartão de usuário.
- **Coluna direita** (flex:1, coluna): **Header** (70px, sticky no topo) + **Main** (scroll vertical, padding `26px 24px 64px`, conteúdo centralizado em `max-width:1180px`).

#### Componente: Sidebar
- **Topo:** logo `exto` (imagem PNG, altura 36px) + label "PORTAL DO COLABORADOR". Em mobile, aparece um botão de fechar (X) à direita.
- **Nav (scroll):**
  - Grupo "MENU": item **Início** (ícone home).
  - Grupo "CATEGORIAS": **RH & Pessoas** (users), **Obras & Operações** (building), **Financeiro** (wallet), **Suporte & TI** (lifebuoy).
  - Item ativo: fundo `accent-tint`, texto `ink`, ícone `accent`. Inativo: texto `text-muted`, ícone `icon-inactive`. Hover: fundo `tile-bg`.
  - Clicar num item filtra o conteúdo do main para aquela categoria (Início = todas).
- **Rodapé:** cartão do usuário — avatar circular "MA" (`avatar-bg`), nome "Mariana Alves", cargo "Coordenadora de Obras" (ambos com ellipsis), botão de sair (ícone logout, hover muda fundo/cor).

#### Componente: Header (topbar)
Da esquerda p/ direita:
- Botão hambúrguer (só mobile — abre a gaveta da sidebar).
- **Saudação** (oculta em mobile): "Bom dia/Boa tarde/Boa noite, Mariana" (dinâmico pelo horário: <12 bom dia, <18 boa tarde, senão boa noite) + data atual em pt-BR capitalizada ("Terça-feira, 23 de junho").
- **Busca** (flex, máx 520px): input com ícone de lupa à esquerda; placeholder "Buscar aplicativos, ferramentas e atalhos…"; foco: borda `accent` + glow `accent-focus`.
- Spacer.
- **Ações:** botão Ajuda (?), botão Notificações (sino com dot `accent` pulsante no canto superior direito), divisor vertical, avatar "MA" circular.

#### Componente: Banner de Comunicado
Card branco, `border` + **borda esquerda de 4px na cor `accent`**, raio 14px, padding `22px 26px`, flex com texto (flex:1) + botão.
- Pill "COMUNICADO" (texto/fundo accent) + data com ícone de calendário ("23 jun").
- Título (`h2`): "Nova Política de Segurança em Obras entra em vigor".
- Parágrafo: "Treinamento NR-18 obrigatório disponível até 30/06. Confira as diretrizes atualizadas para todos os canteiros da Exto." (máx 62ch).
- Botão primário "Ler comunicado" (fundo `accent`, texto branco, ícone seta; hover: brightness .93 + translateY -1px).

#### Componente: Atalhos recentes
Título de seção "ATALHOS RECENTES" + linha horizontal scrollável de **chips** (`flex`, `overflow-x:auto`). Cada chip: ícone + nome do app; hover eleva. Ordem fixa: Ponto Digital, Acompanhamento de Obras, Holerite, Chamados TI.

#### Componente: Favoritos
Título "FAVORITOS" + contador ("N aplicativos"). Grid de cards de app (mesmo card abaixo) apenas com os apps favoritados.

#### Componente: Grupos por categoria
Para cada categoria com apps visíveis: cabeçalho (label uppercase + linha divisória `flex:1` + contador "N apps") seguido do grid de cards.

#### Componente: Card de App (elemento-chave, reutilizável)
- Container: surface, `border`, raio 16px, padding `var(--pad)`, cursor pointer; hover: borda `border-hover` + sombra + `translateY(-3px)`.
- Linha superior: **tile de ícone** (46×46, raio 12, fundo `tile-bg`, ícone 23px `icon-default`) + **botão de favorito** (estrela 17px; cheia=`accent`, vazia=`star-empty`; hover muda fundo). O clique na estrela usa `stopPropagation` (não abre o app).
- Nome (Archivo 600, 15.5px) + descrição (Hanken 400, 13px).
- **Badge** opcional (pill) conforme status do app (ver tabela de status).
- Clicar no card "abre" o app → dispara o toast.

#### Componente: Estado vazio
Quando a busca/filtro não retorna apps: ícone de lupa em tile + "Nenhum aplicativo encontrado" + "Tente outro termo de busca ou categoria."

#### Componente: Toast
Pílula fixa no rodapé central, fundo `ink`, texto branco, dot `accent` pulsante: "Abrindo {nome do app}…". Aparece por ~2,2s ao abrir um app.

---

## Interactions & Behavior
- **Busca ao vivo:** filtra todos os apps por nome **ou** descrição (case-insensitive). Quando há busca ativa, ocultam-se Banner, Atalhos recentes e Favoritos (mostra-se só os grupos com resultados; senão, estado vazio).
- **Filtro por categoria:** clicar num item de categoria da sidebar mostra apenas aquela categoria; "Início" mostra tudo (incluindo as seções extras). Em mobile, clicar fecha a gaveta.
- **Favoritar:** toggle na estrela do card; atualiza a seção Favoritos imediatamente. `stopPropagation` para não abrir o app.
- **Abrir app:** clique no card/chip → toast por ~2,2s (no codebase real, navegar para o app).
- **Saudação/data:** calculadas a partir do horário/data atuais.
- **Notificações:** dot pulsante (animação `exPulse` ~2,4s). Sino é estático no protótipo (abrir central de notificações no real).
- **Hover/foco:** cards, chips, botões e input têm transições de `border-color/box-shadow/transform/filter` (.15–.18s).

### Responsividade
- Breakpoint em **≤ 860px** (largura da janela) → modo "narrow":
  - Sidebar vira **gaveta** sobreposta: `position:fixed`, fora da tela (`translateX(-110%)`), desliza com transição `.28s cubic-bezier(.4,0,.2,1)`; backdrop escuro (`rgba(22,20,18,.45)`) clicável para fechar.
  - Aparecem o botão hambúrguer (abre) e o X na sidebar (fecha).
  - A saudação no header é ocultada para dar espaço.
- O grid de apps é fluido (`auto-fill, minmax(244px,1fr))`) e reflui sozinho.

> Implementação: no protótipo isso é feito via CSS custom properties no elemento raiz (`--sbpos`, `--sbx`, `--bd-disp`, `--ham`, `--greet`, além de `--accent`, `--pad`, `--gap`), atualizadas por JS no resize. No seu framework, prefira media queries / hook de breakpoint + estado `menuOpen`.

## State Management
Estado necessário (do protótipo):
- `query: string` — termo de busca.
- `activeCat: 'all' | 'rh' | 'obras' | 'fin' | 'ti'` — categoria ativa.
- `favs: string[]` — ids de apps favoritados (default: `ponto, holerite, obras, reembolso`).
- `menuOpen: boolean` — gaveta mobile aberta.
- `isNarrow: boolean` — viewport ≤ 860px.
- `toast: string | null` — nome do app sendo aberto.

Derivações: `groups` (categorias × apps filtrados por busca+categoria), `showExtras` (`query==='' && activeCat==='all'`), `bannerVisible`, `favApps`, `recentApps`, `isEmpty`, saudação/data.

## Tweaks (props configuráveis no protótipo)
- `accentColor` — cor de acento (opções: `#AE3A23` Exto / `#2E2C2A` grafite / `#2A5A8C` azul). Default `#AE3A23`.
- `density` — `comfortable` | `compact` (afeta padding dos cards e gap do grid).
- `showBanner` — liga/desliga o banner de comunicado.

## Dados (apps do protótipo)
10 apps. Cada um: `id`, `cat`, `name`, `desc`, `badge?`, `bk?` (kind do badge).

| id | categoria | nome | descrição | badge |
|---|---|---|---|---|
| ponto | rh | Ponto Digital | Registre entradas, saídas e justifique ausências. | — |
| holerite | rh | Holerite | Contracheques, informes de rendimento e 13º. | Novo informe (accent) |
| ferias | rh | Férias & Benefícios | Solicite férias e gerencie seus benefícios. | — |
| obras | obras | Acompanhamento de Obras | Cronograma, medições e avanço físico das obras. | Atualizado hoje (ok) |
| diario | obras | Diário de Obra | Registros diários, clima e efetivo em campo. | — |
| frota | obras | Frota & Veículos | Reserve veículos e acompanhe manutenções. | — |
| reembolso | fin | Reembolsos | Lance despesas e adiantamentos de viagem. | 2 em análise (warn) |
| compras | fin | Compras & Suprimentos | Requisições, cotações e ordens de compra. | — |
| chamados | ti | Chamados TI | Abra e acompanhe tickets de suporte técnico. | 1 aberto (accent) |
| ged | ti | Documentos (GED) | Contratos, projetos e arquivos da empresa. | — |

Labels de categoria: `rh`→"RH & Pessoas", `obras`→"Obras & Operações", `fin`→"Financeiro", `ti`→"Suporte & TI". Ordem: rh, obras, fin, ti.

## Assets
- `assets/exto-logo-transparent.png` — logo da Exto com fundo transparente (425×216), usado na sidebar. Derivado do logo original enviado pelo cliente. Use o logo oficial vetorial (SVG) se disponível no codebase.
- **Ícones:** desenhados como SVGs *inline* de traço único (estilo lucide), 24×24, `stroke=currentColor`, `stroke-width:1.7`. Mapeamento app→ícone: ponto=clock, holerite=receipt, ferias=sun, obras=building, diario=clipboard, frota=truck, reembolso=wallet, compras=cart, chamados=lifebuoy, ged=folder. Ícones de UI: search, bell, help, menu, close, logout, arrow, calendar, star/starFill, home, users. **Recomendação:** substituir pela biblioteca de ícones do seu codebase (ex.: lucide-react) — os nomes acima correspondem 1:1 ao lucide.

## Próximos passos (não implementados — preparados na UI)
- **Perfil de acesso:** filtrar a lista de apps por permissão do colaborador (apps que ele não pode acessar não aparecem ou aparecem bloqueados).
- **Login** antes do hub.
- **Central de notificações** (sino) e **tela de detalhe** de cada app.

## Files
- `EXTOAPP.dc.html` — protótipo completo (markup + lógica + tokens inline).
- `assets/exto-logo-transparent.png` — logo usado.

# Plano de implementação do redesign — Movfit Mobile

Este documento é a fonte única para levar o redesign do canvas para o aplicativo. Ele junta as decisões tomadas, as regras de execução, a arquitetura, as ferramentas, as dependências e a ordem de implementação, tela por tela, com o commit de cada passo.

- **Design de referência:** canvas em https://claude.ai/artifact/PfYPru6BT5Ah8NrHGNwdCo (privado) e cópia local em `docs/redesign/canvas/`, um arquivo `.dc.html` por tela. O nome de cada arquivo é o código usado neste plano (ex.: `T3-Execucao`).
- **Repositórios:** `oalisonmartins/mobile-movfit` (app) e `oalisonmartins/movfit_backend` (API NestJS).
- **Base de código:** a `main` atual do app, que já tem a arquitetura em camadas aplicada em autenticação e onboarding (commits `861e721` e `f2ed9a0`).

---

## Sumário

1. [Decisões já tomadas](#1-decisões-já-tomadas)
2. [Regras de execução](#2-regras-de-execução)
3. [Arquitetura em camadas](#3-arquitetura-em-camadas)
4. [MCPs, skills e ferramentas](#4-mcps-skills-e-ferramentas)
5. [Dependências e configuração](#5-dependências-e-configuração)
6. [Mapa de navegação](#6-mapa-de-navegação)
7. [Mapa de dados](#7-mapa-de-dados)
8. [Ordem dos blocos](#8-ordem-dos-blocos)
9. [Blocos em detalhe](#9-blocos-em-detalhe)
10. [Checklist de cada tela](#10-checklist-de-cada-tela)
11. [Riscos e pontos de atenção](#11-riscos-e-pontos-de-atenção)

---

## 1. Decisões já tomadas

| Tema | Decisão |
| --- | --- |
| Arquitetura | Container em `src/app` (rota do Expo Router), Screen em `src/screens`, Hook com a lógica em `src/hooks`, Service chamando serviços externos em `src/services`. Detalhes na seção 3. |
| Hooks | Mesmo padrão da `main`: hook de tela em `src/hooks/useNomeDaTela.tsx` com `export default`. Hooks de dados (TanStack Query) continuam em `src/hooks/queries/<área>` e `src/hooks/mutations/<área>`, agora chamando o service da área. |
| Navegação | 4 abas com rótulo (Hoje, Dieta, Treino, Progresso), botão `+` fixo ao lado da barra, Perfil pelo avatar. Água deixa de ser aba. |
| Acento por área | Hoje neutro, Dieta verde, Água azul, Treino violeta, Progresso rosa, Perfil neutro. Botão principal sempre violeta. |
| Tema | Claro e escuro pelos tokens do `theme.ts`. O escuro segue o canvas; o claro sai das mesmas regras, com revisão de contraste em cada bloco. |
| Boas-vindas | Mantida, com a marca do app (símbolo + letreiro do `BrandMark`), sem o mosaico de ícones. Botão principal "Criar minha conta", secundário "Já tenho conta". |
| Login social | Apple e Google, com endpoint novo no backend (`POST /auth/social`). |
| Onboarding | 6 passos curtos + "Montando seu plano" + "Plano pronto". O passo de treino escolhe os dias específicos da semana. |
| Dias de treino | O backend ganha `availableWeekDays` na preferência de treino (mesmo bloco do PATCH). Alternativa, se você preferir não mexer no schema: o app envia a contagem e guarda os dias no aparelho. |
| Preferência de treino | Editável em Metas e preferências, com `PATCH /workouts/preferences/me` implementado no backend. |
| Código de barras | Câmera com `expo-camera` e endpoint novo no backend (`GET /foods/barcode/:barcode`), que busca no banco e, se não achar, na Open Food Facts, salva com `source = OPENFOODFACTS` e devolve o alimento com `id`. |
| Receitas | CRUD já existente no backend (`/recipes/me`). Sem mock. |
| Capa de receita | Upload pelo backend, com armazenamento S3 compatível (Cloudflare R2): contrato `ImageStorage`, URL assinada e envio direto do app para o bucket com `expo-image-picker`. |
| Gráfico de músculos | Radar mantido no treino concluído e no cartão de compartilhar. Barras da faixa ideal (10 a 20 séries) na tela do plano. As opções roda, colmeia e mosaico ficam só no canvas. |
| Lembrete de pesagem | Só o dia da semana. Dispara às 07:00, a cada 2 semanas, sempre no dia escolhido. Notificação local (Notifee). |
| Pendências locais | As alterações não commitadas das rodadas anteriores viram commits de base no bloco 0, antes de tudo. |
| Plano e canvas | Este arquivo e `docs/redesign/canvas/` entram no repositório no primeiro commit do bloco 0. |

---

## 2. Regras de execução

### 2.1 Blocos e commits

1. **Um bloco por vez, uma tela por vez.** Cada tela é implementada, validada e commitada antes da próxima. Telas grandes podem ter mais de um commit (ex.: service, depois tela), mas cada commit deixa o app compilando e funcionando.
2. **Commit só com autorização explícita.** A regra do projeto (`.claude/rules/git.md`) proíbe commit implícito. Ao aprovar este plano para execução, você autoriza os commits listados aqui, um a um, na ordem do plano. Qualquer commit fora da lista precisa de nova autorização.
3. **Formato do commit:** Conventional Commits em inglês, uma única linha de até 72 caracteres, sem corpo e sem trailers (nada de `Co-Authored-By`). Escopo quando ajudar: `feat(diet): …`, `refactor(workout): …`.
4. **Commits atômicos:** uma mudança lógica por commit. Nunca misturar refatoração de área com tela nova, nem app com backend.
5. **Antes de cada commit:** `pnpm lint`, `pnpm typecheck` e o fluxo Maestro da área (quando houver ambiente). No backend: `pnpm lint`, `pnpm typecheck` e `pnpm test`, além dos hooks do lefthook, que não podem ser pulados.
6. **Push:** ao fim de cada bloco, no branch de trabalho (`ccr-54e21362-a92a18` no app; o mesmo nome no backend, para rastrear). Push com `git push -u origin <branch>`. Pull request só quando você pedir.
7. **Voltar atrás:** como cada tela é um commit, reverter é `git revert <hash>` do commit da tela. Nunca usar `reset`, `rebase` ou `amend` sem autorização específica.
8. **Dúvida = pergunta.** Qualquer comportamento que o canvas e este plano não definam é perguntado antes de implementar.

### 2.2 Código

1. **Sem abreviações** em nomes de variáveis, funções, tipos, arquivos e props (`index`, não `i`; `event`, não `e`; `button`, não `btn`; `previousValue`, não `prev`). Exceções só para nomes fixos de bibliotecas.
2. **Sem comentários** em código novo, nem JSDoc. O nome explica a intenção; se não explicar, renomeie ou extraia uma função.
3. **Arquivos atômicos:** um componente, hook, service, schema ou utilitário por arquivo, com uma responsabilidade clara. Componente de tela que passe de ~150 linhas é sinal para extrair partes.
4. **TypeScript estrito** (`.claude/rules/typescript.md`): sem `any`, sem `as` para mascarar dado não validado, `interface` para contratos de objeto, `type` para uniões, early return, objetos de entrada quando houver mais de dois parâmetros relacionados.
5. **Export nomeado** em tudo, exceto onde o padrão exige default: containers (Expo Router) e hooks de tela (padrão da `main`).
6. **Textos** em `src/copies/screens/<tela>.ts` (padrão da `main`), nunca escritos direto no JSX de telas novas.
7. **Tokens:** cores, espaçamentos, raios e tipografia só por `useUnistyles()`/`theme.ts`. Nenhuma cor nova. Se o canvas pedir uma cor que não existe, parar e perguntar.
8. **Acessibilidade:** alvo de toque mínimo de 44 pt, `accessibilityRole` e `accessibilityLabel` em todo controle, estado selecionado por `accessibilityState`, significado nunca só pela cor (ícone + texto), suporte a fonte grande e a "reduzir movimento" (`useReduceMotion`).
9. **Flags:** funcionalidades que dependem de backend ainda não publicado ficam atrás de uma constante em `src/constants/features.ts` (padrão `IS_<FUNCIONALIDADE>_ENABLED`) e o service decide entre rede e mock em `src/api/mocks/`.
10. **Formatação:** Biome do projeto (largura de linha 80 na `main`).

### 2.3 Fidelidade ao design

1. Antes de cada tela, abrir o arquivo correspondente em `docs/redesign/canvas/` e listar estados, textos e interações.
2. Depois de implementar, comparar com o canvas no web (`pnpm web` + Playwright, ver seção 4.3) e, quando houver emulador, no Maestro com captura de tela.
3. Diferenças conscientes (por limitação de plataforma) vão para a seção "Desvios" no fim deste arquivo, com o motivo.

---

## 3. Arquitetura em camadas

### 3.1 Camadas e responsabilidades

| Camada | Onde | Faz | Não faz |
| --- | --- | --- | --- |
| **Container** | `src/app/**/index.tsx` (ou `<rota>.tsx`) | Chama o hook da tela e repassa o retorno para a Screen como props. `export default` (Expo Router). | Lógica, estado, chamadas de rede, estilos. |
| **Screen** | `src/screens/<nome-da-tela>/index.tsx` | Monta a interface com componentes; recebe tudo por props tipadas (`interface <Nome>ScreenProps`). Export nomeado `<Nome>Screen`. | Buscar dados, navegar sozinha, ler stores. |
| **Componentes da tela** | `src/components/screens/<área>/<Componente>/index.tsx` | Partes visuais da tela, puras, com props. | Lógica de dados. |
| **Componentes comuns** | `src/components/common/<Componente>/index.tsx` | Peças do sistema usadas em várias áreas (botão, campo, folha, chip…). | Regra de negócio. |
| **Hook da tela** | `src/hooks/use<NomeDaTela>.tsx` | Estado da tela, formulário (React Hook Form + Zod), navegação, composição de queries e mutations, tratamento de erro com toast. `export default`. | Chamar axios direto. |
| **Hooks de dados** | `src/hooks/queries/<área>/use-<recurso>.ts`, `src/hooks/mutations/<área>/use-<ação>.ts` | `useQuery`/`useMutation` com `keys` de `src/lib/query/keys`, chamando o service. | Montar requisição HTTP. |
| **Service** | `src/services/<área>-service.ts` | Objeto `<área>Service` com funções assíncronas que falam com o mundo externo: API (`publicApi`/`protectedApi`), mocks atrás de flag, Notifee, câmera, armazenamento local, SDKs nativos. Converte erros com `toApiError` e respostas com os `parse*` de `src/utils`. | Estado de interface, toast, navegação. |
| **Tipos, schemas, utilitários** | `src/types`, `src/schemas`, `src/utils/<área>` | Contratos, validação Zod, funções puras (formatar, converter unidade, calcular). | Efeitos colaterais. |

Fluxo: `Container → Hook da tela → Hooks de dados → Service → API`.

### 3.2 Esqueleto de referência

```tsx
// src/app/(panel)/workout.tsx
import useWorkout from "@/hooks/useWorkout"
import { WorkoutScreen } from "@/screens/workout"

const WorkoutContainer = () => {
  const workout = useWorkout()

  return <WorkoutScreen {...workout} />
}

export default WorkoutContainer
```

```tsx
// src/screens/workout/index.tsx
import { WeekTrail } from "@/components/screens/workout/WeekTrail"
import { WORKOUT_COPY } from "@/copies/screens/workout"

interface WorkoutScreenProps {
  weekDays: WeekTrailDay[]
  todayWorkout: TodayWorkoutCard | null
  onOpenTrainingDay: (trainingDayId: string) => void
}

export const WorkoutScreen = ({ weekDays, todayWorkout, onOpenTrainingDay }: WorkoutScreenProps) => {
  return (/* … */)
}
```

```tsx
// src/hooks/useWorkout.tsx
import { router } from "expo-router"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"

const useWorkout = () => {
  const activeWorkoutPlan = useActiveWorkoutPlan()

  const openTrainingDay = (trainingDayId: string) => {
    router.push({ pathname: "/workout/day/[id]", params: { id: trainingDayId } })
  }

  return { /* … */ onOpenTrainingDay: openTrainingDay }
}

export default useWorkout
```

```ts
// src/hooks/queries/workout/use-active-workout-plan.ts
export const useActiveWorkoutPlan = () => {
  return useQuery({
    queryKey: keys.workouts.activePlan(),
    queryFn: workoutService.getActivePlan,
  })
}
```

```ts
// src/services/workout-service.ts
export const workoutService = {
  getActivePlan: async () => {
    try {
      const { data } = await protectedApi.get<ActiveWorkoutPlanResponse>("/workouts/plans/me/active")

      return data.workoutPlans.map(parseWorkoutPlan)[0] ?? null
    } catch (error) {
      throw toApiError(error)
    }
  },
}
```

> Os comentários com o caminho do arquivo existem só neste documento.

### 3.3 Migração das áreas

Hoje só autenticação e onboarding seguem as camadas. Cada bloco de área começa com um commit `refactor(<área>): move api calls into <área> service`, que cria `src/services/<área>-service.ts` e faz os hooks de dados existentes chamarem o service, **sem mudar comportamento**. Só depois vêm as telas novas.

Services previstos:

| Service | Conteúdo |
| --- | --- |
| `auth-service.ts` (existe) | + `signinWithSocialProvider` |
| `session-service.ts` (existe) | sem mudança |
| `onboarding-service.ts` (existe) | + dias da semana |
| `user-service.ts` | `/users/me` |
| `profile-service.ts` | perfil e preferências de dieta e treino |
| `dashboard-service.ts` | composição do dia e resumo da semana |
| `nutrition-service.ts` | progresso e entradas de alimentação |
| `food-service.ts` | busca por nome e por código de barras |
| `diet-service.ts` | dietas e refeições |
| `recipe-service.ts` | receitas e vínculo com refeição |
| `image-upload-service.ts` | URL assinada e envio da capa |
| `hydration-service.ts` | progresso, histórico e entradas de água |
| `workout-service.ts` | planos, dias, ativação, sequência |
| `workout-session-service.ts` | sessão local (AsyncStorage) e histórico |
| `exercise-service.ts` | catálogo (mock atual) e progressão |
| `set-type-service.ts` | tipos de série |
| `weight-service.ts` | registro e evolução de peso |
| `body-measurement-service.ts` | medidas, evolução e sugestões |
| `notification-service.ts` | Notifee: lembretes, descanso, lista local |
| `weight-reminder-service.ts` | agendamento quinzenal |
| `share-service.ts` | captura e compartilhamento do cartão |
| `connectivity-service.ts` | estado da conexão (NetInfo) |
| `subscription-service.ts` | planos mockados |
| `settings-service.ts` | exportar dados e excluir conta (mocks atuais) |

---

## 4. MCPs, skills e ferramentas

### 4.1 MCPs

| MCP | Para quê | Quando | Situação |
| --- | --- | --- | --- |
| **Serena** | Navegar e entender o código por símbolos, referências e pontos de chamada antes de mexer (regra `.claude/rules/mcp-usage.md`). | Início de cada tela: localizar componentes, hooks e services reaproveitáveis. | Exigido pelas regras, mas não está no `.mcp.json` do projeto. Precisa estar configurado no seu ambiente local; na nuvem, usar Grep/Glob como substituto e avisar. |
| **Context7** | Documentação da versão exata de Expo SDK 58, Expo Router, Reanimated 4, Gesture Handler 3, Unistyles 3, TanStack Query 5, React Hook Form, Zod 4, Notifee, expo-camera, expo-apple-authentication, Google Sign-In e, no backend, NestJS 11, Prisma 7 e AWS SDK v3. | Antes de usar uma API que não esteja no código, ou em caso de comportamento dependente de versão. | Configurado no `.mcp.json` (precisa de `CONTEXT7_API_KEY`). Falhou nesta sessão na nuvem. |
| **Maestro** | Validar fluxos reais no emulador e capturar telas. Fluxos existentes em `.maestro/`: `charts.yaml`, `diet.yaml`, `indicators.yaml`, `settings.yaml`, `workout-session.yaml`. | Ao fim de cada tela com fluxo de usuário. Atualizar o fluxo da área e criar novos: `auth.yaml`, `onboarding.yaml`, `today.yaml`, `hydration.yaml`, `recipes.yaml`, `workout-plan-editor.yaml`, `progress.yaml`, `profile.yaml`. | Configurado no `.mcp.json`; exige o CLI `maestro` e emulador ou aparelho. Não disponível na nuvem: lá, validar com web + Playwright e dizer que o Maestro não rodou. |
| **GitHub** (`mcp__github__*`) | Abrir pull request quando você pedir e acompanhar a CI. | Só sob pedido. | Disponível na sessão em nuvem. |

### 4.2 Skills

| Skill | Uso |
| --- | --- |
| `vercel-react-native-skills` (projeto) | Performance de listas (FlashList/`FlatList` com `getItemLayout`), animações com Reanimated, gestos, imagens. Carregar no início dos blocos de Sessão, Dieta e Progresso. |
| `frontend-design` (projeto) | Decisões visuais finas que o canvas não define (estados intermediários, microinterações). |
| Plugin `expo` (`expo@claude-plugins-official`, habilitado em `.claude/settings.json`) | Skills oficiais do Expo para config plugins, builds de desenvolvimento, `expo install` e upgrades. Usar nos blocos com dependência nativa (0, 4, 8, 9, 13). |
| `dataviz` | Gráficos: radar de músculos, barras da faixa ideal, curva de peso, barras de medidas, barras do resumo da semana. |
| `code-review` | Revisão do diff ao fim de cada bloco, antes do push (nível `medium`). |
| `simplify` | Limpeza de duplicação e abstração desnecessária ao fim de cada bloco. |
| `security-review` | Blocos de login social (B2 e 4) e upload de imagem (B4 e 9). |
| `run` | Subir o app (web) para conferir uma tela contra o canvas. |
| Backend: `copywriting`, `find-skills` (em `movfit_backend/.claude/skills`) | Mensagens de erro da API e e-mails, se algum bloco tocar nisso. |

### 4.3 Ferramentas de validação

- `pnpm lint`, `pnpm typecheck` (app); `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e` (backend).
- **Web + Playwright:** `pnpm web`, depois um script Playwright (Chromium já instalado no ambiente em nuvem) captura a tela em 390×844 para comparar com o arquivo do canvas. Capturas de conferência em escala 1.
- **Swagger** do backend em `/docs` para conferir contratos novos.
- **Artifact (read)** para ler a versão publicada do canvas se a cópia local estiver em dúvida.

---

## 5. Dependências e configuração

Toda instalação é confirmada com você no início do bloco em que entra. No app, sempre `npx expo install <pacote>` (escolhe a versão compatível com o SDK 58) e, para pacotes sem versão Expo, `pnpm add`.

### 5.1 App

| Pacote | Bloco | Para quê | Observações |
| --- | --- | --- | --- |
| `expo-apple-authentication` | 4 | Botão e fluxo "Continuar com Apple" (iOS). | Config plugin; capability "Sign in with Apple" no iOS. No Android o botão Apple não aparece. |
| `@react-native-google-signin/google-signin` | 4 | "Continuar com Google". | Config plugin; precisa de `iosUrlScheme` no `app.json` e dos client IDs (variáveis abaixo). Não funciona no Expo Go: exige build de desenvolvimento. |
| `expo-camera` | 8 | Leitor de código de barras (`CameraView` com `barcodeScannerSettings` EAN-13, EAN-8, UPC-A, UPC-E). | Config plugin com texto da permissão de câmera em português. |
| `expo-image-picker` | 9 | Escolher ou tirar a foto da capa da receita. | Config plugin com textos de permissão. |
| `expo-image-manipulator` | 9 | Reduzir a foto (ex.: 1200 px, JPEG 0,8) antes do upload. | |
| `react-native-view-shot` | 13 | Capturar o cartão de compartilhar como imagem. | |
| `expo-sharing` | 13 | Ação "Mais" do compartilhar (folha nativa). | |
| `expo-media-library` | 13 | Ação "Salvar" na galeria. | Config plugin com texto de permissão. |
| `expo-clipboard` | 13 | Ação "Copiar" (imagem na área de transferência). | |
| `@react-native-community/netinfo` | 16 | Aviso "Sem conexão" (S5). | |
| Remover `react-native-body-parts-anatomy` | 13 | Só o `MuscleMap` usava; o redesign mantém o radar e não tem mapa do corpo. | Remover junto com o `MuscleMap`, se nada mais o usar. |

Variáveis novas em `.env.example` (app):

- `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`
- `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`

Mudanças no `app.json`: plugins `expo-apple-authentication`, `@react-native-google-signin/google-signin`, `expo-camera`, `expo-image-picker`, `expo-media-library`; `ios.usesAppleSignIn: true`; splash com fundo violeta da marca e o símbolo branco (`assets/images/splash-icon.png` refeito a partir do `movfit-symbol.svg`).

Depois de mexer em plugins: `pnpm prebuild` e novo build de desenvolvimento (`pnpm ios` / `pnpm android`).

### 5.2 Backend

| Pacote | Bloco | Para quê |
| --- | --- | --- |
| `google-auth-library` | B2 | Validar o `idToken` do Google (`verifyIdToken`, audiência = client IDs). |
| `jose` | B2 | Validar o `identityToken` da Apple contra o JWKS `https://appleid.apple.com/auth/keys`. |
| `@aws-sdk/client-s3` e `@aws-sdk/s3-request-presigner` | B4 | URL assinada de upload no R2 (API S3). |

A busca na Open Food Facts (B3) usa `fetch` nativo do Node 24, sem dependência nova.

Variáveis novas em `.env.example` (backend):

- `GOOGLE_CLIENT_IDS` (lista separada por vírgula: web, iOS, Android)
- `APPLE_BUNDLE_ID`
- `OPEN_FOOD_FACTS_USER_AGENT` (nome genérico do app, sem dado pessoal)
- `IMAGE_STORAGE_ENDPOINT`, `IMAGE_STORAGE_REGION`, `IMAGE_STORAGE_BUCKET`, `IMAGE_STORAGE_ACCESS_KEY_ID`, `IMAGE_STORAGE_SECRET_ACCESS_KEY`, `IMAGE_STORAGE_PUBLIC_BASE_URL`

Você cria o bucket no Cloudflare R2, a chave de API e os client IDs no Google Cloud e no Apple Developer; o código lê só das variáveis.

### 5.3 Acesso aos repositórios

- O backend está clonado em `/home/user/movfit_backend` com acesso de leitura nesta sessão. Para os blocos B1 a B4 é preciso anexá-lo com permissão de escrita (o assistente pede no início do bloco B1).
- Sessões locais precisam do Serena e do Maestro configurados, e o Context7 com `CONTEXT7_API_KEY`.

---

## 6. Mapa de navegação

| Tela (canvas) | Rota hoje | Rota nova | Tipo |
| --- | --- | --- | --- |
| E0 Abertura | splash nativo | splash nativo (`app.json`) | config |
| E1 Boas-vindas | `(auth)/welcome` | `(auth)/welcome` | tela |
| E2, E2b Entrar | `(auth)/signin` | `(auth)/signin` | tela |
| E3 Criar conta | `(auth)/signup` | `(auth)/signup` | tela |
| E4, E5 Esqueci a senha / e-mail enviado | `(auth)/forgot-password` | `(auth)/forgot-password` | tela com 2 estados |
| E6, E7 Nova senha / link inválido | `reset-password` | `reset-password` | tela com 2 estados |
| O1–O8 Primeiros passos | `onboarding` | `onboarding` | tela com 8 passos |
| H1 Hoje (+ S1 primeiro dia) | `(panel)/index` | `(panel)/index` | aba |
| H2 Registrar rápido (+) | `MoreDock`/`AddButton` | folha aberta pelo `+` do `Dock` | folha |
| H3 Notificações | `NotificationsSheet` | `notifications` | tela |
| H4 Resumo da semana | — | `weekly-summary` | tela |
| A1 Hidratação | `(panel)/hydration` | `hydration` (fora das abas) | tela |
| D1 Dieta (Hoje) + R1 Receitas | `(panel)/diet` | `(panel)/diet` com abas internas Hoje/Receitas | aba |
| D2 Adicionar alimento | `FoodSheet` | `diet/add-food` | tela |
| D3 Leitor | — | `diet/scanner` | tela |
| D4 Produto | — | folha sobre `diet/scanner` | folha |
| D5 Menu da dieta | — | folha | folha |
| D6 Minhas dietas | `diet/history` | `diet/history` | tela |
| D7 Editar dieta | `diet/edit` | `diet/edit` | tela |
| D8, D8b Dieta anterior | `diet/[id]` | `diet/[id]` + folha de confirmação | tela |
| D9 Nova dieta | `diet/new` | `diet/new` | tela |
| R2 Receita | — | `recipes/[id]` | tela |
| R3 Nova / editar receita | — | `recipes/new`, `recipes/[id]/edit` | tela |
| T1 Treino (+ S2 sem plano) | `(panel)/workout` | `(panel)/workout` | aba |
| T2 Treino selecionado | `workout/day/[id]` (não commitado) | `workout/day/[id]` | tela |
| T3–T3g Execução e folhas | `workout/execute` | `workout/execute` | tela + folhas |
| T4 Concluído | `workout/session/[id]` | `workout/session/[id]` | tela |
| T5 Compartilhar | `ShareCard` (não commitado) | `workout/session/[id]/share` | tela modal |
| T6, T6b Plano | `workout/plans/[id]` | `workout/plans/[id]` | tela |
| T7 Meus planos | `workout/plans/index` | `workout/plans/index` | tela |
| T8 Histórico | `workout/history` | `workout/history` | tela |
| T9 Menu do plano | — | folha | folha |
| C1 Novo / editar plano | `workout/new`, `workout/edit` | `workout/editor/index` (novo e edição por parâmetro) | tela |
| C2 Treino do plano | `PlanEditor/DayPanel` | `workout/editor/day/[weekDay]` | tela |
| C3 Adicionar exercício | `ExerciseSheet` | `workout/editor/exercises` | tela modal |
| C4 Exercício do plano | `PlanBuilder/Exercise` | `workout/editor/exercise/[exerciseKey]` | tela |
| C5 Como funciona o treino | `TrainingGuide/Sheet` | folha | folha |
| P1 Peso / P2 Medidas | `(panel)/weight`, `(panel)/body-measurements` | `(panel)/progress` com abas internas Peso/Medidas | aba |
| P3 Nova medição | `NewBodyMeasurementForm` | `progress/new-measurement` | tela |
| P4 Lembrete de pesagem | `ReminderSheet` | folha | folha |
| U1 Perfil | `(panel)/more` | `profile/index` | tela |
| U2 Metas e preferências | `(panel)/preferences` | `profile/preferences` (+ telas de edição por seção) | tela |
| U3 Assinatura | `(panel)/subscription` | `profile/subscription` | tela |
| U4 Configurações | `(panel)/settings` | `profile/settings` | tela |
| U5 Alterar senha | `PasswordSheet` | `profile/change-password` | tela |
| S6 Não encontrada | `+not-found` | `+not-found` | tela |

O editor de plano (C1 a C4) compartilha um rascunho em memória: store Zustand **não persistido** `src/stores/workout-plan-draft.ts`, criado ao abrir C1 e descartado ao salvar ou cancelar.

---

## 7. Mapa de dados

| Área | Endpoints existentes | Novos (backend) | Local / mock |
| --- | --- | --- | --- |
| Entrada | `/auth/signin`, `/auth/signup`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/refresh`, `/auth/signout` | `POST /auth/social` (B2) | — |
| Onboarding | `POST /onboarding`, `GET /users/me` | `availableWeekDays` no `workoutPreference` (B1) | — |
| Hoje | `/me/nutrition-logs/progress`, `/hydration-logs/me/progress`, `/workouts/plans/me/active`, `/days`, `/streak`, `/diets/me/:id/meals` | — | Sessões locais; lista "primeiro dia" no aparelho |
| Resumo da semana | progresso de nutrição por dia (7 chamadas), `/hydration-logs/me?from&to`, `/streak`, `/weight-logs/me/evolution` | — | Cálculo no `dashboard-service` |
| Notificações | — | — | Store local (Notifee), como hoje |
| Água | `/hydration-logs/me/progress`, `/hydration-logs/me`, `POST/PATCH/DELETE /hydration-entries/me` | — | — |
| Dieta | `/diets/*`, `/meals/me/:mealId/recipes`, `/foods`, `/nutrition-entries/me` | `GET /foods/barcode/:barcode` (B3) | Recentes no aparelho |
| Receitas | `/recipes/me` (GET, POST, PATCH, archive, unarchive, DELETE) | `POST /uploads/images` (B4) | — |
| Treino e editor | `/workouts/plans/*`, `/workouts/set-types`, `/workouts/preferences/me` | — | Catálogo de exercícios e progressão em mock (flags atuais) |
| Sessão | — | — | AsyncStorage (`stores/workout.ts`), como hoje |
| Progresso | `/weight-log`, `/weight-logs/me/evolution`, `/body-measurements/*` | — | Lembrete quinzenal local |
| Perfil | `/profiles/me`, `/diet-preferences/me`, `/workouts/preferences/me`, `/auth/change-password` | `PATCH /workouts/preferences/me` (B1) | Assinatura, exportar e excluir conta em mock (como hoje) |

---

## 8. Ordem dos blocos

| # | Bloco | Repositório | Depende de |
| --- | --- | --- | --- |
| 0 | Preparação | app | — |
| 1 | Fundação visual (componentes do sistema) | app | 0 |
| 2 | Navegação e casca | app | 1 |
| B1 | Preferência de treino: PATCH + dias da semana | backend | — |
| 3 | Entrada (sem login social) | app | 2 |
| B2 | Login social | backend | — |
| 4 | Login social no app | app | 3, B2 |
| 5 | Primeiros passos (onboarding) | app | 2, B1 |
| 6 | Hoje, ações rápidas, notificações e resumo | app | 2 |
| 7 | Água | app | 2 |
| B3 | Alimento por código de barras | backend | — |
| 8 | Dieta | app | 2, B3 |
| B4 | Upload de imagem | backend | — |
| 9 | Receitas | app | 8, B4 |
| 10 | Treino, plano e histórico | app | 2 |
| 11 | Editor de plano | app | 10 |
| 12 | Sessão de treino | app | 10 |
| 13 | Treino concluído e compartilhar | app | 12 |
| 14 | Progresso | app | 2 |
| 15 | Perfil | app | 2, B1 |
| 16 | Estados globais, limpeza e documentação | app | todos |

Os blocos de backend podem ser feitos antes, em paralelo, desde que cada um esteja publicado antes do bloco do app que depende dele. Enquanto um endpoint novo não estiver publicado, o service do app usa a flag correspondente.

---

## 9. Blocos em detalhe

Convenções das listas abaixo:

- **Canvas:** arquivos em `docs/redesign/canvas/`.
- **Arquivos:** caminhos a criar (➕), alterar (✏️) ou remover (➖).
- **Commits:** na ordem; cada linha é um commit.

### Bloco 0 — Preparação

1. **Commits de base das pendências.** Revisar o `git status`, separar por assunto e commitar (as mensagens finais saem da revisão do diff):
   - `chore: add react-native-body-parts-anatomy dependency`
   - `feat(workout): add muscle map component`
   - `feat(workout): add week trail, streak line and training day row`
   - `feat(workout): add workout hero, volume chart and share card`
   - `feat(workout): add training day screen`
   - `refactor(workout): use new components in workout and plan screens`
   - `docs: add workout flow prototype`
2. **Trazer a `main`:** `git fetch origin main` e `git merge --no-edit origin/main` no branch de trabalho. Conflito previsto em `src/components/common/layout/RootStack.tsx`; resolver mantendo a versão da `main` e reaplicando o que as pendências mudavam. Se a resolução não for óbvia, parar e perguntar.
3. **Documentação do redesign:** `docs: add redesign implementation plan and canvas` (este arquivo + `docs/redesign/canvas/`).
4. **Pastas e convenções:** conferir `src/screens`, `src/services` e `src/copies/screens` (já existem na `main`). Criar `src/constants/features.ts` com as flags novas, se ainda não existir: `IS_SOCIAL_AUTH_ENABLED`, `IS_BARCODE_LOOKUP_ENABLED`, `IS_IMAGE_UPLOAD_ENABLED`, `IS_WORKOUT_PREFERENCE_UPDATE_ENABLED`.
   - `chore: add redesign feature flags`
5. **Checagem:** `pnpm install`, `pnpm lint`, `pnpm typecheck`, app abrindo no web.

### Bloco 1 — Fundação visual

Objetivo: ter todas as peças do canvas (página "Sistema e componentes" e padrões repetidos) prontas e isoladas, antes das telas. Cada componente é um commit.

| Componente | Canvas de referência | Arquivo | Observações |
| --- | --- | --- | --- |
| `BrandMark` com variante `word` | `Brand` | ✏️ `src/components/common/BrandMark/index.tsx` | Adicionar o letreiro sozinho (mesmo contorno do kit) e degradê lilás→violeta. |
| `Icon` (mapa de nomes para lucide) | `Icon` | ➕ `src/components/common/Icon/index.tsx` | Um ponto único com os nomes usados no canvas (`grip`, `book`, `folder`, `wifiOff`, `compass`…). |
| `TextField` | `Field` | ✏️ `src/components/common/Input` | Rótulo, texto ao lado, unidade, senha com olho, foco com anel violeta, erro com ícone + texto, dica. |
| `SocialSignInButton` | `Social` | ➕ `src/components/screens/Auth/SocialSignInButton/index.tsx` | Apple (fundo branco) e Google (contorno), mesma altura e peso. |
| `SegmentedControl` | O2, O5, C2, C4 | ➕ `src/components/common/SegmentedControl/index.tsx` | `radiogroup`, opção ativa violeta. |
| `ChoiceChip` revisado | O4, O6, C3 | ✏️ `src/components/common/ChoiceChip` | Selecionado com check, desabilitado quando o limite foi atingido. |
| `OptionCard` | O1, O3, O5 | ➕ `src/components/common/OptionCard/index.tsx` | Cartão de rádio com ícone, título, descrição e marcador. |
| `Stepper` | C4 | ➕ `src/components/common/Stepper/index.tsx` | Botões − e + de 36 pt com área de toque de 44 pt. |
| `WeekDayPicker` | O5, C1 | ➕ `src/components/common/WeekDayPicker/index.tsx` | 7 dias com letra do treino ou tracejado. |
| `ListGroup` e `ListRow` | U1, U4, D5, T9 | ✏️ `src/components/common/Settings` | Lista agrupada sem borda. |
| `BottomSheet` padrões | T3b–T3g, D8b, P4, C5 | ✏️ `src/components/common/BottomSheet` | Alça, título, ação principal, ação destrutiva em vermelho. |
| `ConfirmSheet` | T3f, T3g, D8b | ➕ `src/components/common/ConfirmSheet/index.tsx` | Ícone em bloco suave, título, descrição, botões. |
| `Skeleton` | S4 | ➕ `src/components/common/Skeleton/index.tsx` | Brilho animado, desligado com "reduzir movimento". |
| `EmptyState` | S2, S3 | ➕ `src/components/common/EmptyState/index.tsx` | Ilustração por slot, título, texto, ação principal e link. |
| `ErrorState` revisado | S5 | ✏️ `src/components/common/Feedback` | Cartão com "Tentar de novo". |
| Avisos (toasts) | S7 | ✏️ configuração do `sonner-native` em `AppProviders` | Concluído, desfazer, informação e erro (erro fica até tocar). |
| `AreaGlow` | H1, D1, T1, P1 | ➕ `src/components/common/AreaGlow/index.tsx` | Brilho radial do topo, com a cor da área. |
| `MacroBar` | D1, D8, O8, Folder | ➕ `src/components/common/MacroBar/index.tsx` | Proteína, carboidrato e gordura proporcionais às calorias. |
| `LetterTile` | T1, T6, C1, O5 | ➕ `src/components/screens/workout/LetterTile/index.tsx` | Letra do treino, descanso tracejado. |
| `SetTypeBadge` | T3, C4, C5 | ➕ `src/components/screens/workout/SetTypeBadge/index.tsx` | Cores dos tipos A, P, válida, D, F e personalizado. |
| `PlanFolder` | `Folder` | ➕ `src/components/common/PlanFolder/index.tsx` | Pasta grande e pequena, treino (violeta) ou dieta (verde), em uso ou anterior. |
| `IdealRangeBars` | T6 | ➕ `src/components/screens/workout/IdealRangeBars/index.tsx` | Barras com a faixa de 10 a 20 séries sombreada. |
| `MuscleRadarChart` | M0 | ✏️ radar atual | Ajustar ao visual do canvas (contorno de hoje + semana). |

Commits, um por linha da tabela, no formato `feat(ui): add segmented control` ou `refactor(ui): restyle choice chip`.

Validação: tela de catálogo temporária só em desenvolvimento **não** entra no repositório; conferir no web com uma rota local descartada antes do commit.

### Bloco 2 — Navegação e casca

1. `refactor(navigation): move hydration out of tabs` — `src/app/hydration/index.tsx`.
2. `feat(navigation): add progress tab with weight and measurements` — `src/app/(panel)/progress.tsx` (provisório reaproveitando as telas atuais, até o bloco 14).
3. `refactor(navigation): move profile screens under profile stack` — `profile/index`, `profile/preferences`, `profile/subscription`, `profile/settings`, `profile/change-password` (provisório com as telas atuais).
4. `feat(navigation): add four-tab dock with quick add button` — ✏️ `src/app/(panel)/_layout.tsx`, ✏️ `src/components/common/Dock`; ➖ `MoreDock`, `MoreSheet`, `(panel)/more.tsx`, `(panel)/weight.tsx`, `(panel)/body-measurements.tsx`, `(panel)/preferences.tsx`, `(panel)/settings.tsx`, `(panel)/subscription.tsx`.
5. `feat(today): add quick actions sheet` (H2) — ➕ `src/components/screens/dashboard/QuickActionsSheet`, ➕ `src/hooks/useQuickActions.tsx`. Ações: alimento (D2), escanear (D3), água (+250, +500, outro), treino (T2 do próximo dia), peso (P1).
6. `feat(navigation): open profile from avatar` — avatar no topo de Hoje, Dieta, Treino e Progresso.

Validação: navegar por todas as abas e pelo `+`; Maestro `indicators.yaml` e `settings.yaml` atualizados.

### Bloco B1 — Backend: preferência de treino

Repositório `movfit_backend`, módulo `src/modules/workout/workout-preference`, seguindo `CLAUDE.md` e `.claude/rules/*` do backend.

1. **Schema:** `availableWeekDays WeekDay[]` em `WorkoutPreference` (migração `add_available_week_days_to_workout_preferences`). Preencher registros antigos com os primeiros N dias a partir de segunda, onde N = `availableDaysPerWeek`. Manter `availableDaysPerWeek`, derivado de `availableWeekDays.length`.
   - `feat(workout): add available week days to workout preference`
2. **Criação:** `CreateWorkoutPreferenceRequestDto` e o fluxo de `POST /onboarding` aceitam `availableWeekDays` (dias únicos, de 1 a 7). Validador `assert-valid-available-week-days.validator.ts` + erro `invalid-available-week-days.error.ts`.
   - `feat(workout): accept week days when creating workout preference`
3. **Atualização:** `PATCH /workouts/preferences/me` com `UpdateWorkoutPreferenceUseCase` (`experienceLevel?`, `sessionsDuration?`, `availableWeekDays?`, `emphasizedMuscles?`), recalculando `availableTimePerDayInSeconds` pela duração. Spec do use case ao lado.
   - `feat(workout): add update workout preference endpoint`
4. **Presenter:** devolver `availableWeekDays`.
   - `feat(workout): expose available week days in preference presenter`
5. **Documentação:** Swagger e `CLAUDE.md` do backend.
   - `docs(workout): document workout preference update`

Validação: `pnpm test -- workout-preference`, `pnpm test:e2e` se houver cenário, conferir no Swagger.

### Bloco 3 — Entrada

Canvas: `E0-Splash`, `E1-BoasVindas`, `E2-Entrar`, `E2b-ErroLogin`, `E3-CriarConta`, `E4-EsqueciSenha`, `E5-EmailEnviado`, `E6-NovaSenha`, `E7-LinkInvalido`.

| Tela | Container | Screen | Hook | Service |
| --- | --- | --- | --- | --- |
| Abertura | `app.json` (splash) | — | — | — |
| Boas-vindas | ✏️ `src/app/(auth)/welcome/index.tsx` | ✏️ `src/screens/welcome/index.tsx` | ➕ `useWelcome.tsx` (navegação) | — |
| Entrar | ✏️ `src/app/(auth)/signin/index.tsx` | ✏️ `src/screens/signin/index.tsx` | ✏️ `useSignin.tsx` | `auth-service` |
| Criar conta | ✏️ `src/app/(auth)/signup/index.tsx` | ✏️ `src/screens/signup/index.tsx` | ✏️ `useSignup.tsx` | `auth-service` |
| Esqueci a senha | ✏️ `src/app/(auth)/forgot-password/index.tsx` | ✏️ `src/screens/forgot-password/index.tsx` | ✏️ `useForgotPassword.tsx` | `auth-service` |
| Nova senha | ✏️ `src/app/reset-password/index.tsx` | ✏️ `src/screens/reset-password/index.tsx` | ✏️ `useResetPassword.tsx` | `auth-service` |

Componentes: ➕ `src/components/screens/Auth/AuthDivider` ("ou com e-mail"), ➕ `CredentialErrorBanner` (E2b, mensagem genérica que não diz se o erro foi no e-mail ou na senha), ✏️ `PasswordRules` (lista viva de 5 regras), ➕ `SentEmailCard` (E5, com "Corrigir"), ➕ `ResultMessage` (E5 e E7). ➖ `Auth/Tiles`, `Auth/Tile`, `src/constants/auth/tiles.ts`.

Copies: ✏️ `src/copies/screens/welcome.ts`, `signin.ts`, `signup.ts`, `forgot-password.ts`, `reset-password.ts`.

Os botões Apple e Google entram no bloco 4; neste bloco o espaço deles não aparece.

Commits:
- `feat(auth): refresh splash with brand symbol`
- `feat(auth): redesign welcome screen with brand mark`
- `feat(auth): redesign signin with generic credential error`
- `feat(auth): redesign signup with live password rules`
- `feat(auth): redesign forgot password and sent email states`
- `feat(auth): redesign reset password and invalid link states`
- `chore(auth): remove welcome tiles`

Validação: Maestro novo `auth.yaml` (boas-vindas → criar conta → onboarding; entrar com erro; esqueci a senha).

### Bloco B2 — Backend: login social

Módulo `auth`.

1. **Schema:** tabela `UserAuthProvider` (`provider` enum `APPLE`/`GOOGLE`, `providerUserId`, `userId`, único por `provider + providerUserId`); `User.passwordHash` passa a ser opcional (conta criada só com social). Migração `add_user_auth_providers`.
   - `feat(auth): add user auth providers`
2. **Contratos e providers:** `domain/contracts/social-token-verifier.contract.ts` (classe abstrata com `verify(provider, identityToken)` devolvendo `{ providerUserId, email, name? }`); `infra/providers/apple-token-verifier.provider.ts` (`jose` + JWKS da Apple, audiência `APPLE_BUNDLE_ID`); `infra/providers/google-token-verifier.provider.ts` (`google-auth-library`, audiências de `GOOGLE_CLIENT_IDS`).
   - `feat(auth): add apple and google token verifiers`
3. **Use case:** `signin-with-social-provider.use-case.ts`: verifica o token; encontra pelo vínculo; se não houver, vincula a um usuário com o mesmo e-mail verificado ou cria um novo; emite `accessToken` e `refreshToken` como o signin. Erros: `invalid-social-token.error.ts`, `social-email-not-verified.error.ts`. Specs mockando os contratos.
   - `feat(auth): add sign in with social provider use case`
4. **Rota:** `POST /auth/social` `@IsPublic()`, DTO `{ provider, identityToken, name? }` (a Apple só envia o nome no primeiro login).
   - `feat(auth): add social sign in endpoint`
5. **Troca e redefinição de senha** para conta sem senha: `change-password` exige senha atual só quando existir; `forgot-password` permite criar a primeira senha.
   - `fix(auth): support accounts without password`
6. `docs(auth): document social sign in`

Validação: specs dos use cases e providers (com chaves de teste), e2e de `POST /auth/social` com verificador falso.

### Bloco 4 — Login social no app

1. `chore(auth): add apple and google sign in dependencies` (com sua confirmação) + plugins no `app.json` + variáveis no `.env.example`.
2. `feat(auth): add social sign in service` — ➕ `src/services/social-sign-in-service.ts` (fala com os SDKs nativos e devolve `{ provider, identityToken, name }`), ✏️ `auth-service.ts` com `signinWithSocialProvider` (`POST /auth/social` + `sessionService.startSession`), atrás de `IS_SOCIAL_AUTH_ENABLED`.
3. `feat(auth): add social sign in hook` — ➕ `src/hooks/useSocialSignIn.tsx` (estado de carregamento por provedor, cancelamento silencioso, erro em toast).
4. `feat(auth): show apple and google buttons on signin and signup` — Apple só no iOS.

Validação: build de desenvolvimento em aparelho (o simulador não faz login Apple completo); `security-review` do diff.

### Bloco 5 — Primeiros passos (onboarding)

Canvas: `O1-Objetivo` a `O8-Pronto`.

Arquitetura atual na `main`: `src/app/onboarding/index.tsx` → `src/screens/onboarding/index.tsx` → `src/hooks/useOnboarding.tsx` → `src/services/onboarding-service.ts`, com `onboardingStepResolver` e `ONBOARDING_COPY`.

1. **Passos:** `src/constants/onboarding.ts` passa a ter 6 passos de pergunta + `CREATING_STEP` + `SUMMARY_STEP`. `step-resolver` valida por passo: 1 objetivo; 2 sexo, nascimento, altura, peso atual e alvo; 3 nível de atividade + fuso e idioma detectados; 4 tipo de dieta, refeições, restrições e alergias; 5 experiência, dias da semana e duração; 6 foco (até 2) e medidas opcionais.
   - `refactor(onboarding): split questions into six short steps`
2. **Schema:** `workoutPreference.availableWeekDays` (mínimo 1) no lugar de `availableDaysPerWeek`; `to-complete-onboarding-input` envia os dois (o número derivado), conforme B1.
   - `feat(onboarding): choose specific training week days`
3. **Componentes** em `src/components/screens/onboarding/`: ➕ `StepProgress` (barra de 6 segmentos), ➕ `GoalStep`, ➕ `BodyStep`, ➕ `RoutineStep` (com `ActivityLevelMeter` e `RegionCard`), ➕ `DietStep`, ➕ `TrainingStep` (com `WeekDayPicker` e resumo "5 treinos, de A a E. Descanso: sábado e domingo."), ➕ `FocusStep` (com medidas do músculo escolhido), ➕ `CreatingPlan` (O7), ➕ `PlanSummary` (O8). ➖ `Steps/Profile`, `Steps/Diet`, `Steps/Workout`, `Steps/BodyMeasurements`, `Steps/Ready` antigos, depois que os novos estiverem ligados.
   - um commit por passo: `feat(onboarding): add goal step`, `… body step`, `… routine step`, `… diet step`, `… training step`, `… focus and measurements step`
4. `feat(onboarding): add creating plan and summary steps` — O7 aparece enquanto `completeOnboarding` roda (mínimo de 1,2 s para não piscar); O8 mostra calorias com `MacroBar`, água, semana de treino com letras e peso atual → alvo.
5. `refactor(onboarding): remove legacy step components`
6. Copies: ✏️ `src/copies/screens/onboarding.ts`.

Validação: Maestro novo `onboarding.yaml`, do passo 1 ao Hoje.

### Bloco 6 — Hoje, ações rápidas, notificações e resumo

Canvas: `H1-Hoje`, `S1-PrimeiroDia`, `H3-Notificacoes`, `H4-ResumoSemanal` (H2 já no bloco 2).

1. `refactor(dashboard): move api calls into dashboard service` — ➕ `src/services/dashboard-service.ts`, ➕ `nutrition-service.ts`, ➕ `hydration-service.ts` (leitura), hooks de dados existentes passam a usá-los.
2. **Hoje (H1):** ✏️ `src/app/(panel)/index.tsx` (container), ➕ `src/screens/today/index.tsx`, ➕ `src/hooks/useToday.tsx`. Componentes ➕ em `src/components/screens/dashboard/`: `TodayHeader` (avatar, data, saudação, sino com ponto), `DailyGoals` (comer, beber, treinar), `NextActionCard` ("Agora", com a ação principal do momento), `TodayAgenda` ("Ainda hoje"), `WeekSummaryLink`. ➖ seções antigas do dashboard que deixarem de ser usadas.
   - `feat(today): redesign today screen around next action`
3. **Primeiro dia (S1):** ➕ `FirstDayChecklist` (registrar café, primeiro copo, ver o treino de segunda; some quando os três forem feitos, guardado em ➕ `src/stores/first-day-checklist.ts`).
   - `feat(today): add first day checklist`
4. **Notificações (H3):** ➕ `src/app/notifications/index.tsx`, ➕ `src/screens/notifications/index.tsx`, ➕ `src/hooks/useNotifications.tsx`, ✏️ `src/services/notification-service.ts` (lista local, marcar como lida, apagar com mais de 30 dias). ➖ `NotificationsSheet`.
   - `feat(notifications): move notifications into a dedicated screen`
5. **Resumo da semana (H4):** ➕ `src/app/weekly-summary/index.tsx`, ➕ `src/screens/weekly-summary/index.tsx`, ➕ `src/hooks/useWeeklySummary.tsx`, ➕ `src/hooks/queries/dashboard/use-weekly-summary.ts`, função `getWeeklySummary` no `dashboard-service` (junta nutrição de 7 dias, água, sequência e peso; frase do título por regra em ➕ `src/utils/dashboard/build-weekly-headline.ts`). Componentes: `WeeklyHeadline`, `WeeklyAreaRow` (barras de segunda a domingo, cheia = meta batida).
   - `feat(today): add weekly summary screen`

Validação: Maestro novo `today.yaml`.

### Bloco 7 — Água

Canvas: `A1-Hidratacao`.

1. `refactor(hydration): move api calls into hydration service`
2. `feat(hydration): redesign hydration screen with filling bottle` — ➕ `src/app/hydration/index.tsx` (do bloco 2), ➕ `src/screens/hydration/index.tsx`, ➕ `src/hooks/useHydration.tsx`. Componentes: ✏️ `WaterBottle` (garrafa que enche, meta tracejada), `QuickAmounts` (+250, +500, outro), `HydrationTimeline` (com remover e desfazer). O ícone de ajustes abre metas e lembretes de água.

Validação: Maestro novo `hydration.yaml`.

### Bloco B3 — Backend: alimento por código de barras

Módulo `food`.

1. `feat(food): add food by barcode repository method` — `findByBarcode(barcode)` no contrato e na implementação Prisma.
2. `feat(food): add open food facts provider` — contrato `food-catalog.contract.ts` e `infra/providers/open-food-facts.provider.ts` (`fetch` em `https://world.openfoodfacts.org/api/v2/product/:barcode`, `User-Agent` de `OPEN_FOOD_FACTS_USER_AGENT`, mapeia nome, marca, imagem, nutri-score e nutrientes por 100 g; produto sem calorias ou macros = não encontrado).
3. `feat(food): add get food by barcode use case` — procura no banco; se não houver, consulta o provider, salva com `source = OPENFOODFACTS` e devolve. Erro `food-not-found-by-barcode.error.ts`. Specs.
4. `feat(food): add get food by barcode endpoint` — `GET /foods/barcode/:barcode` (8 a 14 dígitos).
5. `docs(food): document barcode lookup`

### Bloco 8 — Dieta

Canvas: `D1-Dieta`, `D2-AdicionarAlimento`, `D3-Scanner`, `D4-Produto`, `D5-MenuDieta`, `D6-MinhasDietas`, `D7-EditarDieta`, `D8-DietaAnterior`, `D8b-UsarDieta`, `D9-NovaDieta`, `S3-DietaSemDieta`.

1. `refactor(diet): move api calls into diet and food services` — ➕ `diet-service.ts`, ➕ `food-service.ts`, ✏️ `nutrition-service.ts`.
2. **Dieta, aba Hoje (D1 + S3):** ✏️ `src/app/(panel)/diet.tsx`, ➕ `src/screens/diet/index.tsx`, ➕ `src/hooks/useDiet.tsx`. Componentes: `DietTabs` (Hoje / Receitas), `CalorieBudget` revisado (número de restantes + barra), `MacroRow`, `MealTimeline` (linha do tempo das refeições com "registrar do plano"), `DietEmptyState` (S3).
   - `feat(diet): redesign diet day with calorie budget and timeline`
3. **Menu (D5):** ➕ `DietMenuSheet` (editar, minhas dietas, metas e preferências, desativar).
   - `feat(diet): add diet menu sheet`
4. **Adicionar alimento (D2):** ➕ `src/app/diet/add-food/index.tsx`, ➕ `src/screens/add-food/index.tsx`, ➕ `src/hooks/useAddFood.tsx`. Componentes: `MealSelector`, `PlannedFoodsCard` ("Registrar todos"), `RecipeShortcuts`, `RecentFoods`, busca com debounce. ➖ `FoodSheet` quando nada mais o usar.
   - `feat(diet): add food search screen with plan and recents`
5. **Leitor (D3) e produto (D4):** dependência `expo-camera` (com confirmação), ➕ `src/app/diet/scanner/index.tsx`, ➕ `src/screens/barcode-scanner/index.tsx`, ➕ `src/hooks/useBarcodeScanner.tsx` (permissão, leitura única com trava, vibração), `food-service.getFoodByBarcode` (`GET /foods/barcode/:barcode`, atrás de `IS_BARCODE_LOOKUP_ENABLED`), ➕ `ProductSheet` (porção, macros, "Adicionar ao jantar", "Escanear outro"), estados de permissão negada e produto não encontrado ("Buscar pelo nome").
   - `chore(diet): add expo camera dependency`
   - `feat(diet): add barcode scanner screen`
   - `feat(diet): add scanned product sheet`
6. **Minhas dietas (D6):** ✏️ `src/app/diet/history.tsx`, ➕ `src/screens/diet-history/index.tsx`, ➕ `src/hooks/useDietHistory.tsx`, com `PlanFolder` ("Em uso" grande, "Anteriores" em grade, célula "Nova dieta").
   - `feat(diet): show diets as folders`
7. **Dieta anterior (D8) e confirmação (D8b):** ✏️ `src/app/diet/[id].tsx`, ➕ `src/screens/diet-detail/index.tsx`, ➕ `src/hooks/useDietDetail.tsx`, ➕ `src/utils/diet/get-calorie-gap.ts`. A confirmação só aparece quando a diferença para a meta passa de 10%; senão, "Usar esta dieta" ativa direto.
   - `feat(diet): redesign previous diet with goal gap confirmation`
8. **Nova dieta (D9) e editar dieta (D7):** ✏️ `src/app/diet/new.tsx`, ✏️ `src/app/diet/edit.tsx`, ➕ `src/screens/diet-editor/index.tsx` (modo novo / edição), ➕ `src/hooks/useDietEditor.tsx`. Componentes: `PlannedVersusGoal`, `MealBlock` (alimentos + "Alimento" e "Receita" tracejados), reordenar refeições. Remoção de alimento com aviso "Desfazer".
   - `feat(diet): redesign diet editor for new and existing diets`

Validação: Maestro `diet.yaml` atualizado + novo cenário do leitor (com código digitado).

### Bloco B4 — Backend: upload de imagem

Módulo novo `upload` (ou `shared/storage`, conforme a convenção do backend).

1. `feat(upload): add image storage contract and s3 provider` — `domain/contracts/image-storage.contract.ts` (`createUploadUrl({ contentType, sizeInBytes })` → `{ uploadUrl, publicUrl, expiresAt }`), `infra/providers/s3-image-storage.provider.ts` (`@aws-sdk/client-s3` + presigner, endpoint do R2).
2. `feat(upload): add create image upload url use case` — aceita só `image/jpeg`, `image/png`, `image/webp` e até 5 MB; chave `users/<userId>/recipes/<uuid>.<extensão>`. Specs.
3. `feat(upload): add image upload url endpoint` — `POST /uploads/images`.
4. `feat(recipe): accept uploaded cover image url` — validar que `coverImageUrl` começa com `IMAGE_STORAGE_PUBLIC_BASE_URL` (além de URLs externas já aceitas).
5. `docs(upload): document image upload`

### Bloco 9 — Receitas

Canvas: `R1-Receitas`, `R2-Receita`, `R3-NovaReceita`.

1. `feat(recipe): add recipe service and data hooks` — ➕ `src/services/recipe-service.ts` (listar, ver, criar, editar, arquivar, apagar, vincular à refeição), ➕ hooks em `src/hooks/queries/recipe` e `src/hooks/mutations/recipe`, ➕ `src/types/recipe.ts`.
2. **Receitas (R1):** aba dentro de Dieta. ➕ `src/screens/recipes/index.tsx`, ➕ `src/hooks/useRecipes.tsx`, componentes `RecipeCategoryFilter`, `RecipeCoverGrid`, `RecipeCover` (foto ou capa gerada com cor e ícone da categoria), marca "Na dieta".
   - `feat(recipe): add recipes tab with cover grid`
3. **Receita (R2):** ➕ `src/app/recipes/[id]/index.tsx`, ➕ `src/screens/recipe-detail/index.tsx`, ➕ `src/hooks/useRecipeDetail.tsx`. Ingredientes, macros por porção, seletor de porções, "Registrar no jantar".
   - `feat(recipe): add recipe detail screen`
4. **Nova / editar receita (R3):** ➕ `src/app/recipes/new/index.tsx`, ➕ `src/app/recipes/[id]/edit.tsx`, ➕ `src/screens/recipe-editor/index.tsx`, ➕ `src/hooks/useRecipeEditor.tsx`, ➕ `src/schemas/recipe.ts`. Capa: `expo-image-picker` + `expo-image-manipulator` → `image-upload-service` (`POST /uploads/images`, depois `PUT` direto na URL assinada) atrás de `IS_IMAGE_UPLOAD_ENABLED`.
   - `chore(recipe): add image picker dependencies`
   - `feat(recipe): add recipe editor`
   - `feat(recipe): upload recipe cover image`

Validação: Maestro novo `recipes.yaml`; `security-review` do upload.

### Bloco 10 — Treino, plano e histórico

Canvas: `T1-Treino`, `S2-TreinoSemPlano`, `T2-TreinoDia`, `T6-Plano`, `T6b-PlanoAnterior`, `T7-MeusPlanos`, `T8-Historico`, `T9-MenuPlano`.

1. `refactor(workout): move api calls into workout services` — ➕ `workout-service.ts`, `exercise-service.ts`, `set-type-service.ts`, `workout-session-service.ts`.
2. **Treino (T1 + S2):** ✏️ `src/app/(panel)/workout.tsx`, ➕ `src/screens/workout/index.tsx`, ➕ `src/hooks/useWorkout.tsx`. Componentes: `WeekTrail` revisado, `WorkoutHero` (letra grande, estado do dia), `NextWorkoutRow`, `WorkoutEmptyState` ("Gerar meu plano" e "Montar do zero").
   - `feat(workout): redesign workout tab with week trail and hero`
3. **Treino selecionado (T2):** ✏️ `src/app/workout/day/[id].tsx`, ➕ `src/screens/training-day/index.tsx`, ➕ `src/hooks/useTrainingDay.tsx`. Resumo por grupo muscular, lista de exercícios, "Começar treino".
   - `feat(workout): redesign training day screen`
4. **Menu do plano (T9):** ➕ `WorkoutPlanMenuSheet`.
   - `feat(workout): add workout plan menu sheet`
5. **Plano (T6 e T6b):** ✏️ `src/app/workout/plans/[id].tsx`, ➕ `src/screens/workout-plan/index.tsx`, ➕ `src/hooks/useWorkoutPlan.tsx`. "Esta semana" (feito hoje, não feito, descanso), "Séries por músculo" com `IdealRangeBars` e origem por treino ao tocar, "Usar este plano" no plano anterior. ➕ `src/utils/workouts/get-weekly-sets-by-muscle.ts` (usa `WEEKLY_SETS_RANGE`).
   - `feat(workout): redesign plan screen with week and ideal range`
6. **Meus planos (T7):** ✏️ `src/app/workout/plans/index.tsx`, ➕ `src/screens/workout-plans/index.tsx`, ➕ `src/hooks/useWorkoutPlans.tsx`, com `PlanFolder`.
   - `feat(workout): show workout plans as folders`
7. **Histórico (T8):** ✏️ `src/app/workout/history.tsx`, ➕ `src/screens/workout-history/index.tsx`, ➕ `src/hooks/useWorkoutHistory.tsx` (reaproveita `use-workout-history.ts`).
   - `feat(workout): redesign workout history`

Validação: Maestro `workout-session.yaml` (parte de navegação).

### Bloco 11 — Editor de plano

Canvas: `C1-EditorPlano`, `C2-DiaDoPlano`, `C3-AdicionarExercicio`, `C4-Exercicio`, `C5-GuiaTreino`.

1. `feat(workout): add workout plan draft store` — ➕ `src/stores/workout-plan-draft.ts` (rascunho em memória: nome, modo `BASIC`/`ADVANCED`, 7 dias, exercícios, séries), ➕ `src/utils/workouts/build-workout-plan-input.ts` (já existe na `main`; reaproveitar).
2. **Editor (C1):** ➕ `src/app/workout/editor/index.tsx` (parâmetro `planId` para edição), ➕ `src/screens/workout-plan-editor/index.tsx`, ➕ `src/hooks/useWorkoutPlanEditor.tsx`. Aviso de plano sugerido, nome, `WeekDayPicker` (liga e desliga dias), lista dos treinos, seletor de modo Básico/Avançado, "Salvar plano". ➖ `src/app/workout/new.tsx`, `src/app/workout/edit.tsx` (redirecionam para o editor).
   - `feat(workout): add workout plan editor screen`
3. **Treino do plano (C2):** ➕ `src/app/workout/editor/day/[weekDay].tsx`, ➕ `src/screens/workout-plan-day/index.tsx`, ➕ `src/hooks/useWorkoutPlanDay.tsx`. Nome, treino/descanso, exercícios arrastáveis (`SortableList`), total de séries e tempo, "Adicionar exercício".
   - `feat(workout): add plan day editor`
4. **Adicionar exercício (C3):** ➕ `src/app/workout/editor/exercises.tsx`, ➕ `src/screens/exercise-picker/index.tsx`, ➕ `src/hooks/useExercisePicker.tsx`. Busca, filtro por músculo, seleção múltipla, "No treino" desabilitado, "Adicionar N exercícios".
   - `feat(workout): add multi select exercise picker`
5. **Exercício do plano (C4):** ➕ `src/app/workout/editor/exercise/[exerciseKey].tsx`, ➕ `src/screens/plan-exercise/index.tsx`, ➕ `src/hooks/usePlanExercise.tsx`. Tipo de carga, séries com tipo (avançado) ou número de séries (básico), faixa de repetições, RIR alvo, descanso, aumento de carga na unidade do usuário, remover do treino.
   - `feat(workout): add plan exercise settings screen`
6. **Guia (C5):** ✏️ `TrainingGuide/Sheet` com tipos de série, RIR com faixa ideal e progressão.
   - `refactor(workout): restyle training guide sheet`
7. `refactor(workout): remove legacy plan editor components` — ➖ `PlanEditor`, `PlanBuilder` antigos depois que tudo estiver ligado.

Validação: Maestro novo `workout-plan-editor.yaml` (criar plano, editar um exercício, salvar).

### Bloco 12 — Sessão de treino

Canvas: `T3-Execucao`, `T3b-DetalhesSerie`, `T3c-TipoSerie`, `T3d-Exercicios`, `T3e-ArrastandoSerie`, `T3f-SairTreino`, `T3g-ConcluirTreino`.

Carregar `vercel-react-native-skills` antes (gestos e animações).

1. `refactor(workout): move session persistence into session service`
2. **Execução (T3 e T3e):** ✏️ `src/app/workout/execute.tsx`, ➕ `src/screens/workout-execution/index.tsx`, ➕ `src/hooks/useWorkoutExecution.tsx`. Componentes em `src/components/screens/workout/Session/`: `SessionHeader` (sair, progresso por segmentos, tempo, lista), `ExerciseTitle` ("Orientações"), `TodayTargetCard` (meta de hoje, expansível), `SetGrid` (linhas arrastáveis com alça, valores de referência em cinza, linha "Adicionar RIR ou nota"), `RestBar` (+15 s, Pular, progresso), `RestFinishedPrompt`, `ExerciseFooter` (anterior / próximo / concluir treino).
   - `feat(workout): redesign session screen header and target card`
   - `feat(workout): redesign draggable set grid`
   - `feat(workout): redesign rest bar and finished prompt`
3. **Detalhes da série (T3b):** `SetDetailsSheet` com RIR (0 falha a 4+) e faixa ideal neutra, nota de até 200 caracteres com sugestões, remover série.
   - `feat(workout): redesign set details sheet`
4. **Tipo da série (T3c):** `SetTypeSheet` agrupado (preparação, trabalho, técnica), tipos personalizados, criar e apagar.
   - `feat(workout): redesign set type sheet`
5. **Exercícios do treino (T3d):** `SessionExercisesSheet` com comparação (acima, iguais, abaixo), reordenação e "Concluir treino".
   - `feat(workout): add session exercises sheet`
6. **Sair (T3f) e concluir com pendências (T3g):** `ConfirmSheet` com números da sessão e lista do que falta.
   - `feat(workout): redesign leave and finish session sheets`

Validação: Maestro `workout-session.yaml` atualizado (arrastar série, nota, descanso, concluir com pendências).

### Bloco 13 — Treino concluído e compartilhar

Canvas: `T4-Concluido`, `T5-Compartilhar`, `M0-Radar`.

1. **Concluído (T4):** ✏️ `src/app/workout/session/[id].tsx`, ➕ `src/screens/workout-session-summary/index.tsx`, ➕ `src/hooks/useWorkoutSessionSummary.tsx`. Radar (contorno de hoje + verde para 10 séries na semana), metas da semana, recorde, "Compartilhar treino".
   - `feat(workout): redesign completed workout summary`
2. **Compartilhar (T5):** dependências `react-native-view-shot`, `expo-sharing`, `expo-media-library`, `expo-clipboard` (com confirmação). ➕ `src/app/workout/session/[id]/share.tsx`, ➕ `src/screens/workout-share/index.tsx`, ➕ `src/hooks/useWorkoutShare.tsx`, ➕ `src/services/share-service.ts` (capturar, salvar, copiar, compartilhar). Estilos escuro, claro e sticker; formatos stories e quadrado.
   - `chore(workout): add share dependencies`
   - `feat(workout): add workout share screen`
3. `chore(workout): remove muscle map and anatomy dependency` — se nada mais usar.

### Bloco 14 — Progresso

Canvas: `P1-Peso`, `P2-Medidas`, `P3-NovaMedicao`, `P4-Lembrete`.

1. `refactor(progress): move api calls into weight and measurement services`
2. **Peso (P1):** ✏️ `src/app/(panel)/progress.tsx`, ➕ `src/screens/progress/index.tsx`, ➕ `src/hooks/useProgress.tsx` (aba interna Peso/Medidas), ➕ `src/components/screens/weight/WeightPanel/index.tsx`. Número atual, variação em 7 dias, meta, curva com períodos, "Registrar" (registrar de novo no mesmo dia substitui).
   - `feat(progress): redesign weight panel with curve`
3. **Medidas (P2):** gráfico de barras agrupadas "Evolução" (períodos 30d/90d/Tudo, comparar até 3 medidas, linhas de valor), mantendo a leitura do gráfico atual.
   - `feat(progress): redesign measurements evolution chart`
4. **Nova medição (P3):** ➕ `src/app/progress/new-measurement.tsx`, ➕ `src/screens/new-measurement/index.tsx`, ➕ `src/hooks/useNewMeasurement.tsx`. Uma medida por vez com dica de como medir, "Pular", "Próxima", "Salvar medição".
   - `feat(progress): add guided measurement flow`
5. **Lembrete (P4):** ➕ `src/services/weight-reminder-service.ts` (agenda, com Notifee, gatilhos `TIMESTAMP` sem repetição para as próximas 6 ocorrências a cada 14 dias, às 07:00, no dia escolhido; reagenda a cada abertura do app), ✏️ `src/stores/weight-reminder.ts` (`{ isEnabled, weekDay }`, sem horário nem lista de dias), ✏️ `use-weight-reminder-sync.ts`, ➕ `WeightReminderSheet` (ativar, dia da semana, "A cada 2 semanas" com as próximas datas). Migração do valor salvo: primeiro dia da lista antiga.
   - `feat(progress): make weight reminder biweekly on a chosen day`

Validação: Maestro `charts.yaml` atualizado + novo `progress.yaml`.

### Bloco 15 — Perfil

Canvas: `U1-Perfil`, `U2-Preferencias`, `U3-Assinatura`, `U4-Configuracoes`, `U5-Senha`.

1. `refactor(profile): move api calls into profile and settings services`
2. **Perfil (U1):** ➕ `src/app/profile/index.tsx`, ➕ `src/screens/profile/index.tsx`, ➕ `src/hooks/useProfileOverview.tsx`. Avatar, nome, objetivo e plano, "Conheça o Pro", lista agrupada.
   - `feat(profile): add profile overview screen`
3. **Metas e preferências (U2):** ➕ `src/app/profile/preferences/index.tsx` + telas de edição por seção (`objective`, `body`, `diet`, `training`), reaproveitando os componentes dos passos do onboarding. Treino usa `PATCH /workouts/preferences/me` (B1), atrás de `IS_WORKOUT_PREFERENCE_UPDATE_ENABLED` até o deploy.
   - `feat(profile): redesign goals and preferences overview`
   - `feat(profile): edit objective, body and diet preferences`
   - `feat(profile): edit training preferences`
4. **Assinatura (U3):** planos Pro e Performance, mensal/anual (mock atual, botões "em breve").
   - `feat(profile): redesign subscription screen`
5. **Configurações (U4):** aparência (claro, escuro, sistema), lembretes (treino, água, refeições, resumo da semana), unidades, idioma, fuso, exportar, sair, excluir conta.
   - `feat(profile): redesign settings screen`
6. **Alterar senha (U5):** ➕ `src/app/profile/change-password.tsx`, ✏️ `useChangePassword.tsx`. ➖ `PasswordSheet`.
   - `feat(profile): move change password into a screen`

Validação: Maestro `settings.yaml` atualizado + novo `profile.yaml`.

### Bloco 16 — Estados globais, limpeza e documentação

Canvas: `S4-Carregando`, `S5-SemConexao`, `S6-NaoEncontrada`, `S7-Avisos`.

1. `feat(ui): add skeletons to main screens` — Hoje, Dieta, Treino, Progresso.
2. `feat(ui): add offline banner` — dependência `@react-native-community/netinfo` (com confirmação), ➕ `connectivity-service.ts`, ➕ `useConnectivity.tsx`, ➕ `OfflineBanner`.
3. `feat(ui): redesign not found screen` — ✏️ `src/app/+not-found.tsx`, ➕ `src/screens/not-found/index.tsx`.
4. `refactor(ui): align toasts with redesign rules` — revisar todas as chamadas de `toast`.
5. `chore: remove unused components and constants` — varredura com Serena (ou Grep) por componentes, hooks, constantes e copies sem referência.
6. `docs: update design guidelines for redesign` — ✏️ `docs/DESIGN_GUIDELINES.md`.
7. `docs: update api map with new endpoints` — ✏️ `docs/API_MAP.md` (social, código de barras, upload, preferência de treino; marcar o que saiu de mock).
8. `test: update maestro flows for redesign` — se algum fluxo ainda não tiver sido atualizado no bloco da área.
9. Revisão final: `code-review` em nível `high` sobre o branch inteiro, checagem de acessibilidade (VoiceOver/TalkBack, fonte grande, reduzir movimento) e contraste do tema claro em todas as telas.

---

## 10. Checklist de cada tela

Para cada tela, nesta ordem:

1. Ler o arquivo do canvas e anotar estados, textos e interações.
2. Serena (ou Grep): localizar o que já existe e pode ser reaproveitado.
3. Context7: conferir APIs que não estejam no código.
4. Escrever o service (ou estender o da área), depois os hooks de dados.
5. Escrever o hook da tela.
6. Escrever componentes da tela, um por arquivo, com props tipadas.
7. Escrever a Screen e o Container.
8. Escrever as copies.
9. Estados: carregando (skeleton), vazio, erro com "Tentar de novo", sem conexão.
10. Acessibilidade: rótulos, papéis, estados, alvos de 44 pt, ordem de leitura, fonte grande.
11. Temas claro e escuro.
12. `pnpm lint` e `pnpm typecheck`.
13. Comparar com o canvas (web + Playwright; Maestro com captura quando houver emulador).
14. Fluxo Maestro da área.
15. Commit da tela com a mensagem do plano.

Ao fim do bloco: `code-review` (medium), `simplify`, push e um resumo para você com o que mudou, o que foi validado e o que não pôde ser validado.

---

## 11. Riscos e pontos de atenção

1. **Merge da `main`** traz refatorações grandes (unidades, modos de plano, camadas). Resolver o conflito do `RootStack` com cuidado e reler `docs/API_MAP.md` da `main` antes do bloco 1.
2. **Unidades:** pesos, alturas, medidas, água e aumento de carga respeitam `useUnitSystem()`. Nenhum texto do canvas com "kg", "cm" ou "L" é fixo no código.
3. **Modos de plano** (`BASIC`/`ADVANCED`) existem na `main` e não aparecem no canvas: o editor (C1/C4) mostra o seletor de modo e esconde os tipos de série no modo básico.
4. **Builds nativos:** blocos 4, 8, 9 e 13 exigem novo build de desenvolvimento; o Expo Go não basta.
5. **Login Apple:** a Apple exige oferecer "Entrar com Apple" sempre que houver outro login social no iOS. Já previsto.
6. **Open Food Facts:** dados de terceiros podem vir incompletos; o backend descarta produtos sem calorias e macros.
7. **Upload:** URL assinada curta (5 minutos), validação de tipo e tamanho no backend, chave por usuário.
8. **Lembrete quinzenal:** Notifee não repete a cada 14 dias; por isso as 6 próximas ocorrências são agendadas e refeitas ao abrir o app. Se o app ficar mais de 12 semanas fechado, o lembrete para até a próxima abertura.
9. **Sessões de treino** continuam locais. Sequência e progressão dependem do histórico no aparelho até existir backend de sessões.
10. **Maestro e Serena** não rodam na nuvem. Validação de interface em nuvem é só pelo web; o resumo de cada bloco diz isso explicitamente.

---

## Desvios

Lista de diferenças conscientes entre o canvas e o app, preenchida durante a implementação.

| Tela | Desvio | Motivo |
| --- | --- | --- |
| Bloco 0 | Commit `style: format codebase with 80 line width` antes das pendências e merge da `main` pulado | A `main` já falhava no lint (largura 80 sem reformatar) e as pendências já estavam sobre a `main` atual |
| Bloco 1 · `ConfirmSheet`, `Skeleton`, `ErrorState`, `TextField` | Estendidos no lugar (`BottomSheet/ConfirmSheet`, `Feedback/*`, `Input/*`) em vez de criar arquivos novos | Já existiam e são usados por várias telas; evita duplicação |
| Bloco 1 · `LetterTile` | Em `src/components/common/LetterTile` | É usado pelo `WeekDayPicker` (comum) e por onboarding e treino |
| Bloco 1 · `MacroBar` | Chama-se `MacroSplitBar` | `Progress/MacroBar` já existe com outro papel (progresso de um macro) |
| Bloco 1 · `EmptyState` | Novo em `common/EmptyState` convive com `Feedback/EmptyState` até o bloco 16 | O antigo é cartão e ainda é usado pelas telas não redesenhadas |
| Bloco 1 · `Stepper` | `common/Stepper` (em linha) convive com `Input/Stepper` (campo) | Formatos diferentes; o de campo sai na limpeza se ficar sem uso |
| Bloco 1 · `PlanFolder`, `Skeleton`, `IdealRangeBars` | Tons do canvas fora da paleta (`#1f1e2c`, `#0f2a18`, `#1d4a2b`, `#163a22`) derivados de tokens existentes com transparência | Regra de não criar cor nova |
| Bloco 1 · Letreiro | Degradê lilás→violeta só no escuro; no claro, violeta→violeta profundo | Contraste do lilás sobre o fundo claro |
| Bloco 1 · Botão Apple | Branco no escuro e preto no claro; cores do logotipo do Google ficam no componente | Regras de marca da Apple e do Google |
| Bloco 1 · Avisos | Erro que fica até tocar ainda não aplicado | O `Toaster` do `sonner-native` não tem duração por tipo; entra no bloco 16 junto com a revisão das chamadas de `toast` |
| Bloco 1 · `Icon` | Nomes sem abreviação (`chevronRight`, `close`, `settings`, `arrowUp`) e sem `ig` | Regra de nomes; o lucide 1.x não tem mais ícones de marca |
| Bloco 1 · Radar | Rótulo do grupo com meta semanal batida ganha "✓" além do verde | Significado nunca só pela cor |
| Bloco 2 · Ordem | Folha de ações rápidas commitada antes do Dock novo | O `+` do Dock precisa abrir a folha no mesmo commit para o app não ficar com botão sem ação |
| Bloco 2 · Avatar | A rota do avatar para `/profile` entrou no commit da pilha de perfil; o commit do avatar só ajusta rótulo e `push` | A troca de links de `/settings` levou junto o avatar |
| Bloco 2 · Ações rápidas | Sem "Escanear" e "Alimento" abre a aba Dieta | Leitor (D3) e Adicionar alimento (D2) só existem no bloco 8; entram na folha lá |
| Bloco 2 · Perfil | `profile/index` provisório (lista simples) e sem `profile/change-password` | U1 e U5 são do bloco 15; a troca de senha segue na folha das configurações até lá |
| Bloco 2 · Progresso | Peso e Medidas movidos para `src/screens/weight` e `src/screens/body-measurements` com seletor no cabeçalho | Provisório até o bloco 14 |
| Bloco 3 · Splash | Imagem única (símbolo + nome em branco) sobre `#7240f5` nos dois temas, gerada a partir dos paths do `BrandMark` | O splash nativo só aceita imagem estática |
| Bloco 3 · Cabeçalho | `Auth.Panel` virou contêiner simples e o cabeçalho ganhou `Auth.Navigation` (voltar ou fechar) e `icon` opcional | E4 e E6 têm o bloco de ícone; E6 e E7 fecham para o login em vez de voltar |
| Bloco 3 · Termos | "Termos de uso" e "Política de privacidade" aparecem em destaque, mas sem link | Ainda não há URL publicada; viram links quando existirem |
| Bloco 3 · Halo | Círculo de E5 com cor sólida (`brandSoft`) em vez do degradê radial | Mesmo componente atende E5 e E7; diferença mínima no escuro |
| Bloco 3 · Link inválido | E7 também aparece quando o backend recusa o token (`INVALID_JWT`, `REVOKED_JWT`), não só sem token | O texto fala em link "já usado", então precisa cobrir o token revogado |
| Bloco 3 · Banner | `CredentialErrorBanner` só aparece para `INVALID_EMAIL_OR_PASSWORD`; demais erros seguem em aviso | Mensagem genérica vale só para credencial errada |
| Bloco 4 · Config | `app.config.ts` só aplica o plugin do Google quando `GOOGLE_IOS_URL_SCHEME` está definida | Sem opções, o plugin cai na variante com Firebase e quebra o prebuild; o client ID ainda não existe |
| Bloco 4 · Web | Botões sociais escondidos na web | Os SDKs nativos de Apple e Google não rodam no `react-native-web` |
| Bloco 4 · Flag | `IS_SOCIAL_AUTH_ENABLED` segue `false` | Precisa do backend com `POST /auth/social` publicado e dos client IDs no `.env` |
| Bloco 4 · Erros | Erros do SDK (sem token, Play Services) viram aviso genérico; erros da API mostram a mensagem do backend | Mensagem do SDK é técnica e em inglês |
| Bloco 5 · Unidades | Sistema de medidas saiu do passo "Seu corpo" e foi para "Alterar" no cartão de região (O3), junto de fuso e idioma | O2 não tem o seletor; o cartão de região já agrupa os ajustes detectados do aparelho |
| Bloco 5 · Região | "Alterar" expande os ajustes logo abaixo do cartão em vez de abrir uma folha | Os seletores de fuso e idioma já abrem a própria folha; folha dentro de folha atrapalha |
| Bloco 5 · Criando | Itens de O7 avançam por tempo (calorias e semana) e "Meta de água" fica calculando até a resposta; mostram "pronto" em vez dos números | As metas só existem depois do `POST /onboarding`; a semana de treino vem do rascunho |
| Bloco 5 · Resumo | Título sem o primeiro nome e sem o halo do topo | `/users/me` só responde depois de concluir, e buscar antes trocaria a rota pelo Hoje |
| Bloco 5 · `OptionCard` | Novo layout `row` (nível de atividade) e parte `Texts` | Evita um segundo componente de opção |
| Bloco 6 · Serviços | Leituras de nutrição, água e peso foram para `nutrition-service`, `hydration-service` e `weight-service`; o `dashboard-service` só tem `getWeeklySummary` | O dashboard não tinha chamada própria; cada serviço fica com a sua área |
| Bloco 6 · Agora | Próxima ação por regra: refeição do plano nas próximas 2 h (ou atrasada até 1 h 30), depois treino pendente, depois refeição mais tarde, depois água, senão "Tudo em dia" | O canvas mostra só o caso da refeição |
| Bloco 6 · Treinar | O status do treino de hoje vem do histórico local de sessões | O app ainda não envia sessões ao backend (o endpoint já existe na `dev` do backend) |
| Bloco 6 · Primeiro dia | Lista guardada por usuário no aparelho; café e água marcam sozinhos quando há registro no dia; o treino marca ao abrir o dia | `/users/me` não informa a data de criação da conta |
| Bloco 6 · Resumo | "Na meta" da dieta = calorias entre 90% e 110% da meta; água em dia = média ≥ 90% da meta; barras do peso sem conceito de "cheia"; compartilhar usa o `Share` do sistema com texto | O canvas não define as regras nem o conteúdo compartilhado |
| Bloco 6 · Resumo | Treinos da semana vêm do histórico local | Mesmo motivo do "Treinar" |
| Bloco 7 · Água | `WaterBottle` foi criado do zero (não existia); a linha tracejada fica a 79% da altura e a água pode passar dela até encher a garrafa (126% da meta) | O canvas trava o enchimento na meta e não mostra o excesso |
| Bloco 7 · Água | Gráfico de 7 dias e anel saíram da tela; o fluxo `charts.yaml` deixou de passar por ela | O canvas não tem gráfico; a semana de água está no resumo da semana (H4) |
| Bloco 7 · Ajustes | O ícone de ajustes abre um sheet com a meta diária (só leitura, calculada pelo perfil), o lembrete de água e "Ajustar metas", que leva a Metas e preferências | A meta de água não é editável no back-end e o lembrete é só uma preferência local |
| Bloco 7 · Registro | Tocar em +250, +500 ou Outro não mostra toast de sucesso, só erro; remover mostra toast com "Desfazer" | A garrafa enchendo já confirma o registro |
| Bloco 8 · Hoje | Aba Receitas mostra um aviso até o bloco 9; "Registrar do plano" aparece só na refeição "Agora"; tocar numa refeição abre Adicionar alimento já nela | O canvas não mostra a ação nem o conteúdo da aba Receitas |
| Bloco 8 · Sem dieta | S3 ganhou "Ver minhas dietas" quando há dietas anteriores | Sem dieta ativa não há menu para chegar às anteriores |
| Bloco 8 · Adicionar | `PlannedFoodsCard` e `RecentFoods` viraram um `FoodList` genérico; `RecipeShortcuts` fica para o bloco 9 (não há serviço de receitas ainda); sem recentes, aparecem sugestões | Mesma lista nas três seções |
| Bloco 8 · Produto | `ProductSheet` nasceu no passo 4 (porção de qualquer alimento) e o leitor só acrescenta "Escanear outro"; leitor e sheet foram um commit só | A busca também precisa escolher a porção |
| Bloco 8 · Leitor | `IS_BARCODE_LOOKUP_ENABLED` ligado (endpoint na `dev` do back-end); back-end passou a devolver `fatsPer100g` | A gordura do produto não vinha na resposta |
| Bloco 8 · Pastas | Sem toque longo nas pastas (o texto "Segure uma pasta" saiu) | O canvas não define as opções |
| Bloco 8 · Anterior | Sem menu "⋯" na dieta anterior; refeições abrem e fecham mostrando os alimentos; data mostrada é a de criação | Não há ações definidas nem data de uso no back-end |
| Bloco 8 · Editor | Ordem das refeições segue o horário (mudar o horário reordena); refeição se ajusta tocando no nome (horário e remover); "Receita" cria receita própria da refeição até o bloco 9; sair com mudanças pede confirmação | A API agenda refeições pelo horário |
| Bloco 9 · Receitas | A categoria é guardada como `BREAKFAST`, `LUNCH`, `SNACK` ou `DINNER` (o back-end aceita texto livre); receita sem categoria usa a capa genérica; "Na dieta" vem das refeições da dieta ativa; o "+" do cabeçalho na aba Receitas cria receita | O canvas não define os valores da categoria |
| Bloco 9 · Receita | "Registrar" cria um registro por ingrediente (quantidade × porções) na refeição do horário atual; o "⋯" abre arquivar e apagar (com confirmação); back-end passou a devolver `name` nos ingredientes | A API não tem registro de receita inteira e não mandava o nome do alimento |
| Bloco 9 · Editor | "Adicionar ingrediente" abre o `FoodSheet` em vez de ir para Adicionar alimento; a quantidade é editada na própria linha, na unidade do usuário; tocar de novo na categoria escolhida tira a categoria; ao criar, abre o detalhe da receita nova; sair com mudanças pede confirmação | Mantém o rascunho na mesma tela |
| Bloco 9 · Capa | `IS_IMAGE_UPLOAD_ENABLED` ligado (endpoint na `dev` do back-end); a foto é recortada em 4:3, reduzida para 1200 px e salva em JPEG 75% (sai sem EXIF); o `PUT` vai sem o token do app; o seletor do sistema dispensa a permissão da galeria | Menos dados enviados e nenhuma localização da foto |
| Bloco 9 · Pendente | `RecipeShortcuts` em Adicionar alimento e o "Receita" do editor de dieta usando receitas salvas ficaram para depois | Fora do escopo das telas R1 a R3 |
| Revisão · Dieta | Refeição registrada abre com um toque e mostra os alimentos com alça para arrastar (ordem guardada no aparelho, como antes do redesign) e "Adicionar alimento"; refeição sem registro continua abrindo Adicionar alimento | O canvas D1 só mostra o resumo, mas o arrastar já existia e tinha sumido no bloco 8 |
| Revisão · Editor de dieta | Alimentos de cada refeição podem ser arrastados; a ordem vai para o back-end ao salvar | Mesmo motivo |
| Revisão · `PlanFolder` | Frente e folhas da pasta "Em uso" de dieta passaram a ser opacas, misturando `successSoft` e `success` (`mixColors`), e o fundo da pasta anterior mistura `background` e `track`; "Em uso" com inicial maiúscula | Com transparência as folhas apareciam umas através das outras e os tons fugiam do canvas |
| Bloco 10 · Services | `workout-session-service` só tem a progressão do exercício: as sessões ficam no aparelho e não há outra chamada de sessão | O back-end ainda não recebe sessões |
| Bloco 10 · Treino | "Treinos do plano" e o histórico saíram da aba (histórico e planos ficam no menu "⋯"); o dia escolhido na trilha troca o destaque; fora de hoje o destaque mostra "Iniciar este treino" e "Ver treino X"; feito mostra "Ver resumo" e compartilhar quando a sessão está no aparelho; botões sobre o cartão roxo usam a variante nova `featured` do `Button` | O canvas T1 só mostra o dia de hoje feito |
| Bloco 10 · Sem plano | "Gerar meu plano" e "Montar do zero" abrem o fluxo atual de novo plano até o editor do bloco 11; aparece "Ver meus planos" quando há planos anteriores | O editor C1 ainda não existe |
| Bloco 10 · Treino selecionado | O aviso de metas atingidas (`GoalNotice`) continua abaixo do radar; o lápis aparece só no plano em uso e abre o editor atual | O aviso já existia e o canvas não o contradiz |
| Bloco 10 · Plano | Sem "⋯" na tela do plano (o menu T9 já leva até ela); a data do plano anterior é a de criação ("criado em outubro de 2026"); "Usar este plano" ativa direto, sem confirmação, com o texto do canvas embaixo | Não há data de uso no back-end |
| Bloco 10 · Meus planos | Mesmas pastas da dieta em violeta, sem toque longo (o texto "Segure uma pasta" saiu); a célula "Nova dieta" virou `NewFolderCell`, comum às duas áreas | O canvas não define as opções do toque longo |
| Bloco 10 · Histórico | Calendário mensal com navegação (o próximo mês trava no mês atual) e lista do mês; recordes vêm das sessões guardadas no aparelho | Mesmo motivo dos services |
| Bloco 11 · Rotas | `workout/new` e `workout/edit` foram apagadas em vez de redirecionar; todos os pontos de entrada (aba Treino, plano, treino do dia, Meus planos, preferências) abrem `workout/editor` com `planId` para editar ou `isBlank` para "Montar do zero" (rascunho com os 7 dias em descanso); o lápis agora edita qualquer plano, não só o em uso | Nenhum link externo usava as rotas antigas |
| Bloco 11 · Editor | O guia C5 abre sozinho na primeira visita (como o editor antigo fazia) e pelo ícone de livro; mudar para Básico volta todas as séries para válidas; sair com mudanças pede confirmação | Mantém o comportamento que já existia |
| Bloco 11 · Treino do plano | Sem "⋯" no C2 (o canvas não define as opções); o nome do treino some no dia de descanso | O canvas só mostra o dia de treino |
| Bloco 11 · Adicionar exercício | "No treino" também compara pelo nome, porque os exercícios de um plano salvo não guardam o id do catálogo; o detalhe mostra músculo e "com carga" ou "peso corporal" (o catálogo não tem o equipamento) | Limite dos dados atuais |
| Bloco 11 · Exercício do plano | No modo Básico a lista de séries vira um contador; remover uma série fica na folha do tipo de série ("Remover série"); a faixa de repetições é digitada nos dois campos; remover do treino pede confirmação | O canvas não mostra como apagar uma série nem o modo Básico |
| Bloco 11 · Guia | Drop-set e Até a falha aparecem como "conta na progressão", como no canvas; a seção "Descanso" do guia antigo saiu; o exemplo de progressão usa o aumento padrão na unidade do usuário | Segue o C5 |
| Bloco 12 · Persistência | As sessões continuam no aparelho; o `workout-session-service` passou a gravar a sessão concluída (com `TODO` para o back-end) e o histórico foi para `stores/workout-history.ts` | O back-end ainda não recebe sessões |
| Bloco 12 · Execução | A demonstração em vídeo saiu da tela (o livro ao lado do nome abre as orientações); os segmentos do topo marcam o exercício atual e os concluídos; "Pular" encerra o descanso sem o aviso de descanso concluído, que aparece só quando o tempo acaba | Segue o T3 |
| Bloco 12 · Grade | O item arrastado ganha fundo elevado e borda violeta e os demais ficam esmaecidos (`SortableList.Surface`), na grade de séries e na lista de exercícios | Segue o T3e |
| Bloco 12 · Detalhes | A faixa ideal do RIR é neutra; tocar de novo no RIR escolhido desmarca | Segue o T3b |
| Bloco 12 · Tipo da série | O `SetTypePicker` comum (usado também no editor de plano) ganhou os grupos com cartões, descrição e marcador de rádio | Um só visual para as duas telas |
| Bloco 12 · Sair e concluir | No `ConfirmSheet`, "Cancelar" vem antes da ação destrutiva; concluir sem pendências mantém o texto atual, sem a lista | Segue o T3f e o T3g |
| Bloco 13 · Concluído e compartilhar | Resumo e compartilhar já tinham o conteúdo do T4/T5 (radar, metas da semana, recordes, estilos e ações); o bloco separou tela, hook e `share-service` e moveu o compartilhar para `workout/session/[id]/share`. As dependências já estavam instaladas e não havia mapa muscular para remover | Trabalho feito nas pendências do bloco 0 |
| Bloco 14 · Medidas | A aba Medidas reaproveita o gráfico de barras e a legenda que já existiam, agora dentro do cartão "Evolução" com os períodos em pílulas. Na aba Medidas, o sino do cabeçalho dá lugar ao botão "Nova medição" do canvas, e o lembrete de pesagem fica na aba Peso | Mantém a leitura do gráfico atual |
| Bloco 14 · Nova medição | Os pontos do fluxo seguem a última medição; sem ela, os músculos sugeridos; sem sugestão, os 7 do canvas. "Pular" no último ponto salva o que foi preenchido. O formulário inline, a tela antiga de peso, `RegisterWeightForm`, `RecordRow` e `AppTopbar` foram removidos | Sem uso depois do redesign |
| Bloco 14 · Lembrete | O store guarda também `startsOn` (data da primeira ocorrência). Sem essa âncora, reagendar a cada abertura do app desalinharia o ciclo de 14 dias. A migração da versão antiga usa o primeiro dia da lista e calcula a âncora | Necessário para a cadência quinzenal |
| Bloco 14 · Validação | `progress.yaml` e `charts.yaml` foram só checados com `check-syntax`, porque não há emulador. As telas foram conferidas no web com dados simulados | Limitação de ambiente |
| Bloco 15 · Perfil | "Dias com dieta" conta os dias com registro nos últimos 365 dias e "treinos feitos" vem do histórico do aparelho. O cartão "Conheça o Pro" só aparece no plano Gratuito | `/users/me` não informa a data de criação da conta, e as sessões ficam no aparelho |
| Bloco 15 · Preferências | As 4 telas de edição são uma rota só (`profile/preferences/[section]`), com os passos do onboarding e o mesmo `onboardingStepResolver`. Corpo e rotina juntam `BodyStep` e `RoutineStep` sem o cartão de região, que fica nas configurações. Os valores das linhas são texto corrido, e o treino mostra "N dias por semana" | Evita 4 telas iguais. O back-end só informa os dias da semana na `dev` |
| Bloco 15 · Treino | Com `IS_WORKOUT_PREFERENCE_UPDATE_ENABLED` desligada, a linha Treino abre o editor de plano, como antes. A edição usa o `TrainingStep` (nível, duração e dias), sem o foco muscular. Ela não foi conferida na tela porque a flag está desligada | `PATCH /workouts/preferences/me` ainda não está publicado |
| Bloco 15 · Assinatura | Só Pro e Performance aparecem (os recursos do mock seguem o canvas), e as perguntas frequentes saíram. O plano atual mostra "Plano atual" desativado. O seletor de cobrança virou o componente comum `PillSwitch`, usado também no tema | Segue o U3 |
| Bloco 15 · Senha | U5 foi feito antes do U4 e ganhou o campo "Repita a nova senha". "Esqueci a senha atual" manda o link de redefinição para o e-mail da conta sem sair da tela | O grupo `(auth)` fica fechado para quem já entrou |
| Bloco 15 · Configurações | "Alterar senha", o cartão de perfil e "Perfil e metas" saíram das configurações, porque ficam no Perfil. `Settings.Profile` e `Settings.Stats` foram removidos | Segue o U4 |
| Bloco 15 · Validação | `profile.yaml` e `settings.yaml` foram só checados com `check-syntax`, porque não há emulador. As telas foram conferidas no web com dados simulados | Limitação de ambiente |
| Bloco 16 · Carregando | `PageSkeleton` (composto) monta o esqueleto de Hoje, Dieta, Treino e Progresso no formato de cada tela, com o cabeçalho real por cima. As demais telas seguem com `ScreenSkeleton` | Segue o S4 nas abas |
| Bloco 16 · Sem conexão | O banner do S5 fica abaixo do cabeçalho das 4 abas e mostra a hora da última conexão. A conectividade vem de um store (`stores/connectivity.ts`), atualizado por `useConnectivitySync` no layout das abas, que também avisa o `onlineManager` do TanStack Query. O hook se chama `use-connectivity.ts` (kebab-case, como os outros hooks que não são de tela) | O `netinfo` tem código nativo e exige um novo build de desenvolvimento |
| Bloco 16 · Avisos | Todos os avisos passam por `@/lib/toast`: o erro fica até ser fechado (com botão de fechar), a remoção com "Desfazer" usa `toast.removed` com ícone de lixeira, e os avisos sem tipo viraram `toast.info`. A falha ao agendar o lembrete em segundo plano some em 4 s, para não ficar presa a cada abertura | Segue o S7 |
| Bloco 16 · Limpeza | Saíram componentes, utilitários, constantes e tokens sem uso (`AddButton`, `Disclosure`, `Form`, `Logo`, `StatCard`, `MacroSummary`, `ListRow`, `PageHeader`, `KeyValueRow`, entradas de escolha antigas, `Sparkline`, `MacroBar`, `InfoNote`, entre outros). As mutations de receita na refeição e de desarquivar ficaram, porque correspondem a endpoints prontos ainda sem tela | Varredura por importações |
| Bloco 16 · Revisão | A revisão `high` apontou e foram corrigidos: o editor de preferências preso no carregamento quando a API falha, edições perdidas quando uma consulta chega atrasada e o envio duplicado pela tecla de retorno (medida e peso). Ficaram como estão: o lembrete que para depois de 6 ocorrências sem abrir o app (risco 8 do plano), a meta de peso que não pode ser apagada (já era assim) e os nomes e exportações padrão dos hooks de tela (convenção do projeto) | Achados da revisão |
| Bloco 16 · Validação | Fluxos Maestro checados com `check-syntax`, sem emulador. Telas novas conferidas no web nos temas claro e escuro, com dados simulados. VoiceOver/TalkBack e fonte grande não foram testados em aparelho | Limitação de ambiente |

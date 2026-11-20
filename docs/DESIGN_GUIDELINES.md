# Diretrizes de design — Movfit Mobile

Este documento registra o refinamento de design aplicado às telas de `src/app/(tabs)/` e define os padrões que devem ser levados ao restante do app (`(auth)`, `(onboarding)`, `diet/new`, `workout/*` e futuras telas).

A identidade visual não mudou: tema escuro roxo/índigo, painéis arredondados (`Panel`), Dock de vidro e tipografia extrabold nos títulos. O foco foi **hierarquia**, **remoção de duplicidade** e **leitura sem ambiguidade**.

---

## 1. Princípios

| Princípio | O que significa na prática | Referência |
| --- | --- | --- |
| Um título forte por tela | Topbar não compete com o título da página. Nada de eyebrow repetindo o assunto do título. | [Apple HIG — Navigation bars](https://developer.apple.com/design/human-interface-guidelines/navigation-bars) |
| Uma ação de destaque por contexto | No máximo um botão `primary` visível por bloco. Ações secundárias são `outline`/`ghost`; destrutivas vão para o fim da tela, como `destructive`. São essas quatro variantes e nenhuma outra (G11). | [Material — Buttons / emphasis](https://material.io/go/design-buttons) |
| Cada informação mora em um lugar | Dados que pertencem a outra tela viram um atalho (`ListRow`), não um resumo repetido. | [NN/g — Progressive disclosure](https://www.nngroup.com/videos/progressive-disclosure/) |
| Secundário atrás de uma ação | Detalhes pouco consultados ficam recolhidos (`Disclosure`). | [NN/g — Progressive disclosure](https://www.nngroup.com/videos/progressive-disclosure/) |
| Ajustes como lista | Configurações usam linhas de lista com chevron e salvam ao mudar. | [Apple HIG — Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) |
| Cor tem significado | Verde só quando o dado indica progresso **para o objetivo do usuário**. Fora disso, neutro. | — |
| Números sem ambiguidade | Sempre mostrar "consumido / meta" com unidade; nunca um percentual que pareça progresso sem ser. | — |

---

## 2. Padrões globais

### G1 — Topbar com saudação só no Início

- `AppTopbar` recebe `showGreeting` (padrão `false`).
- Só o Dashboard (e seus estados de skeleton/erro) usa `<AppTopbar showGreeting />`.
- Nas demais telas a topbar mostra avatar à esquerda e ações à direita, e o `PageHeader` é o único título.

```tsx
<Screen header={<AppTopbar />}>
  <PageHeader title="Peso" />
</Screen>
```

### G2 — `PageHeader` enxuto

- **Não usar `eyebrow`** em telas de primeiro nível. O título já é o nome da tela (ou o nome do recurso, ex.: nome da dieta/plano).
- **Subtítulo só com contexto exclusivo** (ex.: "3 refeições · 2.476 kcal por dia", "5 treinos por semana"). Não repetir dados que aparecem logo abaixo.
- **`actions` com no máximo uma ação principal.** Ações secundárias/destrutivas vão para um painel de opções no fim da tela (ver G5).
- **Telas de plano (Treino e Dieta)**: as ações do plano ficam no topo, em `trailing`, como dois ícones (`PlanHeaderActions`: ✏️ editar e ⋯ mais opções). O ⋯ abre um `BottomSheet` com `Settings.Row`; a ação destrutiva fica por último e continua pedindo confirmação (ver G19).

### G3 — Cor de variação conforme o objetivo (`getDeltaTone`)

`src/utils/progress/get-delta-tone.ts`

```ts
getDeltaTone({ goal, difference, kind: "weight" })
getDeltaTone({ goal, difference, kind: "measurement", site })
// → "success" | "neutral"
```

| Objetivo | Peso | Medidas de cintura/abdômen/quadril/core | Demais medidas |
| --- | --- | --- | --- |
| `LOSE_FAT` | queda = success | queda = success | neutral |
| `GAIN_MUSCLE` | alta = success | neutral | alta = success |
| `RECOMPOSITION` | neutral | queda = success | alta = success |
| `MAINTENANCE` | neutral | neutral | neutral |

Use com `Delta` (`value`, `unit`, `tone={getDeltaTone(...)}`): seta + valor absoluto na cor do tom, sem fundo. Nunca usar `warning`/vermelho para variação de corpo — não é erro.

### G3.1 — Indicadores sem badge
O app não usa badges/pílulas coloridas para dados. Seguindo Apple Health, WHOOP e MacroFactor, o dado é tipografia:
- **Variação**: `Delta` (seta + número colorido). A direção vem da seta, não só da cor.
- **Consumido × planejado**: número em destaque + `/ meta unidade` em tom secundário, com `ProgressTrack` fino (`sizes.progress.heightSm`) quando há meta. Meta batida pinta o número e a barra de `success`.
- **Status e rótulos** (tipo de série, plano atual, plano recomendado, desconto): texto colorido — `captionStrong` com ícone opcional, ou `overline` acima do título. Nunca texto sobre fundo `soft` em `radii.full`.
- Chips continuam existindo apenas como **controle** (seleção/filtro), nunca para exibir dado.
- Números que se comparam em coluna usam `fontVariant: ["tabular-nums"]`.

### G4 — Constantes de hidratação

`src/constants/hydration.ts` concentra os valores rápidos de água (`DASHBOARD_QUICK_WATER_AMOUNTS_IN_ML`, `QUICK_WATER_AMOUNTS_IN_ML`), as sugestões da folha "Outro valor" e os limites mínimo/máximo. Nada de arrays numéricos soltos nas telas.

### G5 — `ListRow` para atalhos, ajustes e ações de fim de tela

`src/components/common/Layout/`

```tsx
<Panel.Root>
  <View>
    <ListRow isFirst icon={SlidersHorizontal} label="Ajustar preferências da dieta" onPress={...} />
    <ListRow icon={Pause} label="Desativar dieta" tone="danger" onPress={...} />
  </View>
</Panel.Root>
```

- Props: `label`, `value?`, `icon?`, `tone?: "default" | "danger"`, `isFirst?`, `isLoading?`, `onPress`.
- `tone="danger"` remove o chevron e pinta label/ícone de vermelho.
- Use `KeyValueRow` para dados só de leitura e `ListRow` quando a linha leva a algum lugar ou executa algo.

### G6 — `MacroSummary` com consumido / meta

- O donut continua mostrando a composição dos macros e, no centro, `kcal consumidas / meta`.
- A legenda mostra **gramas consumidas / meta** de cada macro com barra fina (`ProgressTrack`, `heightSm`), em duas linhas (rótulo; barra + valor) para não truncar.
- Antes a legenda mostrava a fatia percentual de cada macro nas calorias, o que parecia progresso.

### G7 — `Disclosure` para conteúdo secundário

`src/components/common/Disclosure/` (composition pattern)

```tsx
<Disclosure.Root>
  <Disclosure.Trigger openLabel="Ver mais nutrientes" closeLabel="Ocultar nutrientes" />
  <Disclosure.Content>{...}</Disclosure.Content>
</Disclosure.Root>
```

Animação com `FadeIn`/`FadeOut` do Reanimated (respeita "reduzir movimento" automaticamente).

### G8 — `RingChart` em SVG

`src/components/common/Charts/RingChart.tsx`

- Anel em SVG (`react-native-svg`) animado com Reanimated (`useAnimatedProps` em `strokeDashoffset`).
- Traço mais fino: `sizes.ring.medium.stroke = 12` (antes 16) e `sizes.ring.large.stroke = 16` (antes 28).
- Trilho na própria cor do anel com 16% de opacidade (antes `track` cinza, quase invisível no escuro) e arco com degradê.
- Quando a meta é atingida, a tela passa `color={colors.palette.success}`.
- Centro: **valor absoluto em destaque**, percentual como detalhe (`1.650` / `de 2.884 ml · 57%`), e um texto abaixo com o que falta ou "Meta do dia batida".

### G9 — Chips como legenda de gráfico

- `ChipToggle` aceita `accentColor`; `ChipGroup` aceita `getAccentColor(value)`.
- Chip selecionado com cor = bolinha da cor da série + borda na mesma cor. Ele é a legenda: o gráfico não desenha legenda própria.
- O gráfico vem **antes** do seletor, para o dado aparecer sem rolagem.

### G9.1 — Gráficos cartesianos (`Chart`)

`src/components/common/Charts/Chart/`: SVG puro (`react-native-svg` + `d3-shape` para as curvas), animações no UI thread com Reanimated. Não usar ECharts nem outra lib de gráficos pesada.

```tsx
<Chart.Root labels={labels} values={values} accessibilityLabel="Gráfico de peso com 7 registros">
  <Chart.Plot>
    <Chart.Grid />
    <Chart.XAxis />
    <Chart.Area values={values} color={area.fillFrom} fromOpacity={area.fillFromOpacity} toOpacity={area.fillToOpacity} />
    <Chart.Cursor />
    <Chart.Line values={values} color={area.stroke} />
    <Chart.Marker values={values} color={area.stroke} />
  </Chart.Plot>
  <Chart.Tooltip series={[{ label: "Peso", color: area.stroke, values }]} formatValue={formatKg} />
</Chart.Root>
```

- **Pouca tinta**: 3 linhas de grade sólidas e suaves, valores à direita; sem bolinha em todos os pontos.
- **Ponto atual em destaque**: `Chart.Marker` marca o último valor (ou o tocado) com halo.
- **Detalhe sob demanda**: tocar ou arrastar mostra `Chart.Tooltip` como uma pílula acima do cursor.
- **Barras**: `Chart.Root scale="zero" hasBoundaryGap` + `Chart.Bars`. Cápsulas com trilho de fundo; o dia atual (ou o tocado) fica em cor cheia e os demais atenuados; meta batida usa `chart.bar.goalReached`. `Chart.GoalLine` desenha a meta pontilhada.
- `Sparkline` e `DonutChart` são componentes folha em SVG, sem eixos nem gestos.

### G10 — Componentes compostos novos

| Componente | Partes | Uso |
| --- | --- | --- |
| `Disclosure` | `Root`, `Trigger`, `Content` | Conteúdo recolhível |
| `WeekTrail` (`src/components/screens/workout/WeekTrail/`) | `Root`, `Day` | Trilha da semana: 7 nós ligados por uma linha, com feito, hoje, perdido, a fazer e descanso, e a letra do treino (ver G19) |
| `WorkoutHero` (`src/components/screens/workout/WorkoutHero/`) | `Root`, `Heading`, `Stats`, `Stat`, `Progress`, `Note`, `Actions` | Card em destaque do dia selecionado, com a letra do treino como marca d'água |
| `SetPips` (`src/components/screens/workout/SetPips/`) | `Row`, `Bar`, `Legend` | Barra de XP: um quadrado por série, meta de 10 marcada depois do 10º |
| `WorkoutShareCard` (`src/components/screens/workout/ShareCard/`) | `Root`, `Header`, `Muscles`, `Stats` | Card de compartilhamento nas variantes escuro, claro e sticker |
| `WorkoutSession` (`src/components/screens/workout/Session/`) | `Root`, `Header`, `Content`, `Progress`, `Demo`, `ExerciseSummary`, `SetTable`, `Footer`, `SetTypeSheet`, `SetDetailsSheet`, `ExerciseList`, `GuideSheet` | Sessão de treino em foco por exercício (ver G14) |
| `SessionReport` (`src/components/screens/workout/SessionReport/`) | `Root`, `Summary`, `Exercise`, `SetRow` | Detalhe de uma sessão concluída no histórico |
| `DayPicker` (`src/components/screens/diet/DayPicker/`) | `Root`, `Day` | Últimos 7 dias da dieta, com dia da semana, número e ponto em hoje |
| `CalorieBudget` (`src/components/screens/diet/CalorieBudget/`) | `Root`, `Summary`, `Macros`, `Nutrients` | Resumo do dia: kcal restantes no anel, macros com "Faltam X g" e nutrientes secundários (ver G15) |
| `Meal` (`src/components/screens/diet/Meal/`) | `Root`, `Header`, `Entries`, `Planned`, `AddFood` | Refeição com status, itens registrados e itens do plano com registro rápido |
| `Settings` (`src/components/common/Settings/`) | `Profile`, `Section`, `Row`, `SwitchRow`, `SelectRow`, `Stats` | Telas de ajustes em lista agrupada (ver G16) |

### G11 — Paleta: neutros com tom de roxo

> **Atualizado em 5 de novembro de 2026.** A paleta passou a ser gerada em OKLCH a
> partir do Violeta da marca (`#6a2cf0`, matiz 287,3°), e o app e o kit deixaram de
> ter roxos diferentes. Os valores das tabelas desta seção são os anteriores, mantidos
> como histórico; os tokens em vigor estão em `src/constants/theme.ts`. O método, as
> regras de uso e os 83 pares de contraste medidos estão em
> [IDENTIDADE.md](./IDENTIDADE.md) e [ACESSIBILIDADE-DE-COR.md](./ACESSIBILIDADE-DE-COR.md).
>
> Tokens novos: `brandBar` (barras, anéis e série 1 do gráfico — no escuro, um degrau
> mais claro que `brand`), `shimmer` (varredura do esqueleto), `featuredTrack` (trilho
> do cronômetro de descanso), `dangerHover` (destrutivo pressionado) e o grupo
> `colors.disabled` (estado inerte dos controles). `line2` passou a ser borda de
> controle em 3:1 (WCAG 1.4.11) e `line` ficou só para divisória.

O roxo da marca (`brand: #6a52f2` / `#5b45e0`) continua como cor principal. O que mudou foram os **neutros** (fundo, cards, linhas, textos), que antes eram índigo saturado e passaram a ser cinzas com um **leve** tom violeta. É a abordagem recomendada pela Radix Colors: usar o cinza saturado com o mesmo matiz da cor de destaque, para a interface parecer harmônica sem competir com ela ([Radix — Composing a palette](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette)).

| Token | Escuro antes → depois | Claro antes → depois |
| --- | --- | --- |
| `background` | `#0d0b22` → `#110f1a` | `#f6f6fd` → `#f8f7fb` |
| `card` | `#15122e` → `#1a1725` | `#ffffff` (igual) |
| `line` / `line2` | `#262150` / `#302a5e` → `#2a2637` / `#332e43` | `#ececf7` / `#e2e2f0` → `#eceaf1` / `#e3e0ea` |
| `track` | `#221d46` → `#242031` | `#eef1f8` → `#f0eef5` |
| `ink` / `ink2` | `#f2f1fb` / `#cfcbe9` → `#efedf5` / `#d0cddd` | `#14142b` / `#3a3a56` → `#1c1a24` / `#45424f` |
| `muted2` | `#a19dc4` → `#9f9bb0` | `#6f6f8d` → `#6e6a7c` |
| `brandSoft` / `brandTint` | `#251d58` / `#1e1849` → `#2a2152` / `#221b40` | iguais |
| Tons `*Soft` (success, warning, info, pink, danger) | fundos com azul → fundos sobre a nova base | iguais |

Regras:
- Roxo saturado só em **destaques**: botão principal, item ativo do Dock, seleção, anéis, links.
- Superfícies (fundo, card, linhas) usam os neutros com tom de roxo, nunca o roxo da marca.
- Não criar cores fora de `src/constants/theme.ts`. O fundo da splash (`app.json`) usa `#110f1a`, igual ao `background` escuro. Mudanças nele só aparecem após um novo build nativo.

#### Cores de status e de gráfico (revisão de novembro de 2026)

As cores de status vinham de dois kits prontos (Tailwind no escuro, Untitled UI no claro). Cada uma tinha luminosidade e saturação diferentes (luminosidade OKLCH de 0,50 a 0,84), e o azul ficava a só 29° do roxo da marca, competindo com ele. Agora todas são geradas em OKLCH, com **a mesma luminosidade e o mesmo croma por modo** e matizes escolhidos em torno do violeta. Esse é o método de paletas perceptualmente uniformes ([Evil Martians — OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-hsl-hsv)), também usado pela Radix.

| Papel | Matiz | Ideia | Uso |
| --- | --- | --- | --- |
| `success` | 152° | verde fresco | proteína, metas batidas, check |
| `warning` | 72° | âmbar | gordura, sequência, acima da meta |
| `info` | 222° | azul-água | água, carboidrato, linha de meta |
| `pink` | 342° | orquídea, análoga ao violeta | peso |
| `danger` | 24° | coral-vermelho, separado da orquídea | erros, ações destrutivas |

| Nível | Escuro (L / C) | Claro (L / C) | Contraste mínimo verificado |
| --- | --- | --- | --- |
| ponto/ícone (`success`…) | 0,78 / 0,135 (âmbar 0,83, azul 0,12) | 0,62 / 0,16 (âmbar 0,67, coral 0,55) | ≥ 3:1 sobre o card (WCAG 1.4.11) |
| texto (`*Ink`) | 0,88 / 0,075 | 0,47 / 0,13 | ≥ 4,5:1 sobre o card e sobre o `*Soft` |
| fundo (`*Soft`) | 0,255 / 0,04 | 0,965 / 0,022 | — |
| preenchido com texto branco (`successStrong`, `dangerStrong`) | 0,54 / 0,15 | 0,54 / 0,16 | ≥ 4,5:1 com `#ffffff` |
| séries de gráfico (`chart*`) | 0,68 / 0,15 | 0,62 / 0,16 | ≥ 3:1 sobre o card |

Regras:
- Botões e selos preenchidos com texto branco (`button.destructive`, `topbar.badge`, check da série concluída) usam os tons `*Strong`. O tom de ponto no escuro é claro demais para texto branco.
- Texto colorido usa sempre `*Ink`, nunca o tom de ponto.
- Nova cor de status: mesmo L/C da tabela, matiz a pelo menos 40° das vizinhas e do roxo (283°).

#### Botões: quatro variantes (revisão de novembro de 2026)

Havia seis variantes, e duas delas eram pele, não papel: `glow` (degradê do roxo +
sombra colorida) era um **segundo botão principal** com outra aparência, e `success`
pintava de verde uma ação que é apenas a principal do seu bloco ("Concluir treino") —
além de não ter `backgroundPressed`, então não dava retorno ao toque. Sobraram quatro,
uma por nível de ênfase, todas com as mesmas quatro chaves de cor:

| Variante | Preenchimento | Pressionado | Rótulo | Borda | Papel |
| --- | --- | --- | --- | --- | --- |
| `primary` | `brand` | `brandHover` | `#ffffff` | — | a ação do bloco; é a única com elevação (`shadows.cta`) |
| `outline` | `card` | `track` | `ink` | `line2` (3:1) | a alternativa ao lado dela |
| `ghost` | transparente | `brandTint` | `brandText` | — | ação terciária, dentro de um painel |
| `destructive` | `dangerStrong` | `dangerHover` | `#ffffff` | — | só dentro de confirmação |

O degradê da marca continua existindo (`gradients.brand`), mas como **fundo** — nos
tiles de `Auth` e no painel do plano recomendado —, não em controle. Verde segue sendo
cor de dado (meta batida, série concluída), não de botão: a regra G3.1 vale aqui
também, cor não é o que diz o que o botão faz.

**Desativado e carregando têm a mesma aparência**, porque nos dois casos o toque não
faz nada. Os dois usam `colors.disabled` (fundo `track`, rótulo e ícone `muted2`,
borda `line`) e **não** `opacity`. Opacidade no controle inteiro compõe rótulo e
preenchimento contra o fundo da tela ao mesmo tempo: o texto branco do `primary` caía
para 2,45:1 no claro e 3,13:1 no escuro. Com o token, o rótulo fica em 5,2:1 nos dois
modos. A WCAG 1.4.3 isenta componente inativo, então isso é legibilidade, não
conformidade — quem está diante de um botão desativado ainda precisa ler o que está
desativado. O que separa os dois estados é o conteúdo (o spinner) e
`accessibilityState={{ disabled, busy }}`, não a cor.

**Retorno ao toque:** controle que troca de cor ao ser pressionado usa
`backgroundPressed` + `motion.pressedScale` (é o caso do `Button`). Controle que não
troca de cor usa `motion.pressedOpacity` — um valor só, em vez dos 0,6 / 0,7 / 0,8 /
0,85 / 0,9 que estavam espalhados pelos componentes.

**Pílulas têm uma altura só:** `sizes.button.sm` (40) em `ChipToggle`, `WaterButton`,
`GramPresets`, `MealChips` e nos botões da `RestBar`. Antes variavam de 30 a 40, e as
duas menores ficavam abaixo do alvo de toque.

### G12 — Espaçamento

Margens seguem o padrão de telas compactas do Material Design 3 (16 dp, com espaçamentos internos em múltiplos de 4) ([SAP Fiori for Android — Layout basics, citando M3](https://www.sap.com/design-system/fiori-design-android/v26-4/foundations/adaptive-layout/layout-basics)).

| Token | Antes | Depois |
| --- | --- | --- |
| `sizes.screen.paddingX` | 20 | 16 |
| `sizes.screen.sectionGap` | 16 | 12 |
| `sizes.panel.padding` | 20 | 16 |
| `sizes.panel.gap` | 14 | 12 |
| `sizes.topbar.paddingLeft` / `paddingRight` | 20 / 14 | 16 / 12 |

Antes o conteúdo de um painel ficava a 40 px da borda da tela; agora fica a 32 px. Use sempre os tokens (`sizes.screen.paddingX`, `sizes.panel.padding`) e nunca valores fixos.

### G13 — Cabeçalho com progresso do dia

- **Avatar com anel do dia:** o anel em volta do avatar (`RingChart size="avatar"`) mostra o progresso médio do dia, calculado por `useDailyProgress` (`src/hooks/use-daily-progress.ts`):
  - calorias: meta batida a partir de 90% da meta diária;
  - água: meta batida em 100%;
  - treino: conta só em dia de treino, e é batida quando há treino concluído hoje.
- **Resumo na saudação (só no Início):** terceira linha, na cor da marca, por exemplo "37% do dia · 0 de 2 metas".
- **Brilho da marca:** degradê vertical do roxo (`colors.topbar.glow` → `glowEnd`), aplicado atrás do cabeçalho fixo de todas as telas pelo `Screen`. Termina transparente para não criar emenda com o conteúdo. A intensidade vem da paleta (`headerGlow` + `headerGlowOpacity`): 8% no claro e 6% no escuro. No fundo escuro o mesmo roxo aparece bem mais, por isso o escuro usa opacidade menor.
- **Fade do cabeçalho:** o `HeaderFade` usa as paradas `headerFadeStart` / `headerFadeMiddle` (claro 1 / 0,6, escuro 0,9 / 0,35), para que o conteúdo passando por baixo do cabeçalho não forme uma faixa escura marcada.
- O avatar anuncia o progresso no leitor de tela ("Abrir sua conta. 37% do dia concluído").
- Referência: anéis de progresso diário do Apple Fitness e do Strava.

---

### G14 — Fluxo de treino: plano simples, sessão completa

- **Plano** (`workout/new`): por exercício, só **séries** e **descanso**, com arrastar para reordenar. Repetições, carga, tipo e notas ficam para a sessão; a faixa de repetições exigida pela API é enviada pelo nível de experiência.
- **Sessão** (`workout/execute`): um exercício por vez (região da demonstração com "Orientações", nome, painel "Meta de hoje" com a última vez, tabela de séries). As séries são arrastáveis, e a lista de exercícios (botão no cabeçalho) também.
- **Linha da série**: `[alça] [sigla ▾] [kg] [reps] [✓]`. A sigla é o tipo (A aquecimento, P preparatória, número = válida, D drop-set, F falha) e abre o `SetTypeSheet`, uma lista agrupada em "Preparação" e "Séries válidas", com descrição. Abaixo da série atual e das concluídas aparece "Adicionar RIR ou nota", que abre o `SetDetailsSheet`. Os campos vazios mostram em cinza o valor da última sessão; concluir sem digitar reaproveita esses valores.
- **Série atual**: a próxima série pendente tem borda na cor da marca.
- **Descanso**: começa ao concluir a série (exceto antes de um drop-set) e aparece no rodapé, com +15s e Pular. Ao zerar, o rodapé mostra "Descanso concluído" com a próxima série e as ações "+30s" e "Ir para a próxima série". Com o app em segundo plano, o Android mostra uma notificação fixa com a contagem regressiva, e ao zerar chega a notificação "Descanso concluído" com as mesmas ações.
- **Histórico**: cada sessão concluída abre `workout/session/[id]`, com duração, volume, séries válidas e descanso, e cada exercício com suas séries (tipo, carga × reps, RIR e nota) e a variação de volume (`Delta`) em relação à sessão anterior.

### G15 — Dieta: diário do dia e registro rápido

- **Dia**: `DayPicker` com os últimos 7 dias; o subtítulo mostra "Hoje · Domingo, 1 de novembro". Em dia anterior, o registro usa o horário da refeição naquele dia.
- **Resumo** (`CalorieBudget`): anel com **kcal restantes** em destaque (como o "Restante" do MyFitnessPal), meta, consumido e refeições registradas ao lado. Acima da meta, o anel fica amarelo e mostra "kcal acima"; a partir de 90% da meta, verde. Macros em três colunas com "Faltam X g"; açúcares tratados como limite.
- **Refeições** (`Meal`): status em texto colorido ao lado do horário — Concluída, Em andamento, Agora (até 2 h após o horário), Próxima, Não registrada. A refeição "Agora" ganha borda na cor da marca. Os alimentos do plano ainda não registrados aparecem em "Do seu plano", cada um com "+" e, havendo mais de um, "Registrar tudo".
- **Busca de alimento** (`FoodSheet`): chips da refeição, campo arredondado com limpar, "Recentes" (últimos 8 com a última quantidade) e resultados em cards com inicial colorida ou foto, marca e fonte, macros com pontos coloridos, kcal da porção e "+" para adicionar direto. No detalhe, atalhos de 50/100/150/200 g. A lista tem altura fixa para o campo continuar visível com o teclado aberto.
- **Busca de exercício** (`PlanBuilder.ExerciseSheet`): mesmo padrão de cards, miniatura na cor do grupo muscular (`MUSCLE_TONES`), ícone de halter ou de pessoa para peso corporal, filtro por músculo e estado "Adicionado".
- Referências: MacroFactor (busca com adicionar direto e porção lembrada), Lifesum e MyFitnessPal (orçamento calórico).

### G16 — Configurações e Preferências em lista agrupada

- Seções com título em `overline` fora do cartão e nota de rodapé opcional, como nos Ajustes do iOS e nas diretrizes do Material.
- Cada linha tem um ícone em quadrado colorido (`IconTile`, tons do tema), rótulo, valor atual à direita e chevron. Escolhas abrem uma lista (`SelectRow`); interruptores usam `SwitchRow`. Ações destrutivas ficam no último grupo, em vermelho e sem chevron.
- Configurações: cartão do perfil no topo → Conta → Aparência e região → Notificações → Dados e privacidade → Sair/Excluir → versão do app.
- Preferências: "Suas metas diárias" (`Settings.Stats`) no topo, seguidas de Objetivo, Corpo e rotina, Alimentação e Treino. O botão "Salvar preferências" só aparece quando há alteração.

### G17 — Progressão de carga

- Faixa "Meta de hoje" (`WorkoutSession.Progression`), recolhida por padrão: escadinha de carga (até 3 sessões anteriores em cinza e hoje na cor da marca, que cresce uma vez ao abrir o exercício), meta e `Delta` da carga (verde só quando sobe). Um toque expande o motivo e as últimas sessões ("Ontem  22,5 kg × 10, 10"). Sem ícone em quadrado nem cor por ação.
- Panorama do treino na lista de exercícios (`WorkoutSession.ExerciseList`): cada exercício mostra seta + diferença da melhor série válida em relação à última vez (verde acima, neutro igual ou abaixo) e, antes de começar, "antes 22,5 kg × 10, 10". A descrição resume "Em relação à última vez: 2 acima · 1 igual · 0 abaixo".
- Com carga: progressão dupla dentro de `minReps`–`maxReps`; ao bater o topo em todas as séries, soma `weightIncrementInKg` e volta para `minReps`; duas sessões abaixo de `minReps` com a mesma carga reduzem ~10%.
- Peso corporal: soma repetições; no topo sugere a variação mais difícil ou +2,5 kg de carga extra; abaixo de `minReps` sugere a variação mais fácil.
- Os placeholders das séries válidas mostram a meta; concluir sem digitar registra a meta.

### G18 — Autenticação e onboarding

- **Sem brilho**: as telas de `(auth)` usam o fundo neutro liso. O brilho do cabeçalho (`topbar.glow`) continua só nas telas internas.
- **Elemento da marca**: blocos inclinados como o logo, um por área do app (Treino em degradê da marca, Dieta, Água e Peso nos tons do Dock). `Auth.Tiles variant="hero"` na boas-vindas e `variant="compact"` na linha do voltar das demais telas. Posições em `src/constants/auth-tiles.ts`. Entram uma vez com mola (`ZoomIn`), sem animação contínua.
- **Boas-vindas** (`(auth)/welcome`): logo, composição de blocos, título, uma linha de apoio, "Começar" (`primary`) e "Já tenho conta" (`ghost`). É o destino do guard para quem não está logado.
- **Login, cadastro e senha** (`Auth` em `src/components/screens/Auth/`: `Root`, `Header`, `Panel`, `Form`, `PasswordRules`, `SwitchLink`, `Tiles`): cabeçalho com voltar e blocos, título e subtítulo; formulário num painel preso à base com cantos superiores arredondados; link para alternar entre login e cadastro no fim do painel. Senha com `PasswordInput` (mostrar/ocultar) e requisitos em duas colunas. "Esqueci a senha" mostra a confirmação na própria tela, com "Reenviar link".
- **Onboarding em 3 passos** (antes 5): Sobre você → Alimentação → Treino. Fuso e idioma vêm do aparelho e ficam numa lista editável no passo 1; as medidas iniciais são uma seção opcional recolhida (`Disclosure`) no fim do passo Treino. A revisão separada saiu: tudo é editável depois em Preferências.
- **Topbar do onboarding**: voltar (a partir do passo 2), barra segmentada e "Sair". Rodapé com um único botão: "Continuar", "Criar meu plano" no último passo e "Começar a usar o Movfit" na tela final.
- **Seções**: escolhas (cards de objetivo e duração, chips) usam `Settings.Section variant="plain"`, sem card em volta, para não empilhar card dentro de card; campos de texto continuam em `variant="form"`. Escolha única em chips usa `ChipChoice` (sem "+", com ✓ no selecionado).
- **Tela final**: metas calculadas pela API com `Settings.Stats` (o mesmo de Preferências) e o resumo do plano (objetivo, dias de treino, dieta).

### G19 — Fluxo de treino: semana, músculos e compartilhamento

- **Letras**: os dias de treino do plano recebem A, B, C… na ordem da semana (`buildWeekSplit`). A mesma letra aparece na trilha, no card de destaque, na lista do plano, no título da tela do treino e no card de compartilhamento.
- **Gráfico de músculos**: radar de 6 eixos (`Charts/MuscleRadar`; Peito, Ombros, Braços, Pernas, Core, Costas, em `MUSCLE_RADAR_GROUPS`), escala relativa ao maior eixo. Toque num eixo mostra as séries e os exercícios do grupo numa faixa acima do gráfico. Nada de boneco ou corpo anatômico.
- **Barras de XP** (`SetPips`): `count` (10 quadrados, sessão) e `goal` (20 quadrados, meta semanal por músculo, `WEEKLY_SETS_RANGE`). Verde só com meta batida (10+ séries válidas); contorno claro marca as séries ganhas na sessão.
- **Resumo do treino concluído**: celebração, grade 2 × 2, metas da semana com "N novas metas" e recordes (melhor série vs. histórico). "Compartilhar treino" no rodapé e no ícone do topo.
- **Compartilhar**: prévia escalada do `WorkoutShareCard`; a captura usa a `View` sem escala (`react-native-view-shot`). Destinos: salvar na galeria, copiar a imagem e a folha do sistema.

## 3. Mudanças por tela

### Início (`index.tsx`)

| Antes | Depois | Motivo |
| --- | --- | --- |
| Legenda de macros em % das calorias | Gramas consumidas / meta com barra (G6) | O % parecia progresso |
| Hidratação: anel "57% da meta" + legenda "Consumido hoje" + "1.650 / 2.884" + "Faltam" | Anel só com "57%", valor "1.650 / 2.884 ml" e "Faltam 1.234 ml" | Três formas de dizer o mesmo dado |
| Card "Água · 7 dias" | Card "Treinos · N/planejados · Nesta semana" | Repetia o painel de hidratação logo acima; treino não tinha resumo |
| Anel de 16 px de traço, trilho invisível | Anel SVG (G8), verde ao bater a meta | Leitura e acabamento |
| — | Requisição de histórico de água de 7 dias removida do `useDashboard` | Deixou de ser usada |

### Dieta (`diet.tsx`)

| Antes | Depois | Motivo |
| --- | --- | --- |
| Eyebrow "Dieta" + título + "Recomposição corporal · 3 refeições por dia" | Título com nome da dieta + "3 refeições · 2.476 kcal por dia" | Objetivo pertence a Preferências; meta calórica é o contexto útil |
| Ações "Desativar" e "Novo alimento" lado a lado no topo | Só "Registrar alimento" no topo; "Desativar dieta" como `ListRow` danger no fim | Ação destrutiva com mesmo peso da principal |
| Fibras/açúcares sempre visíveis | Atrás de "Ver mais nutrientes" (G7) | Informação secundária |
| Card de refeição: "07:00 · planejado 394 kcal" + badge "383 kcal" | "07:00" + "**383** / 394 kcal" e barra fina de progresso, verde a partir de 90% (G3.1) | Relação consumido × planejado explícita, sem badge |
| Macros do alimento sem unidade ("P 5,5g") | "P 5,5 g · C 82 g · G 3,3 g" | Consistência de unidades |
| Painel "Preferências da dieta" | `ListRow` "Ajustar preferências da dieta" | Duplicava Preferências |

### Treino (`workout.tsx`)

| Antes | Depois | Motivo |
| --- | --- | --- |
| Eyebrow + título + objetivo do plano ("Ganhar massa muscular") | Título + "5 treinos por semana" | O objetivo salvo no plano divergia do perfil |
| "Novo plano" + "Iniciar treino de hoje" no topo | Botão de iniciar dentro do painel do dia; `primary` se for hoje, `outline` para outros dias | Ação perto do conteúdo, uma só em destaque |
| Cronograma com cards de 92 px em rolagem horizontal | `WeekStrip` de 7 colunas com hoje, descanso e check de concluído | Dias escondidos; dupla fileira de dias com a sequência |
| `StreakCard` com fileira própria de dias | `StreakCard` compacto (chama + dias seguidos) | Os dias concluídos agora aparecem na faixa semanal |
| Painel "Preferências de treino" | `ListRow` "Ajustar preferências de treino" + `ListRow` "Gerar novo plano" | Duplicava Preferências |
| — | Query `useWorkoutPreference` removida da tela | Deixou de ser usada |

### Hidratação (`hydration.tsx`)

| Antes | Depois | Motivo |
| --- | --- | --- |
| Eyebrow "Hidratação" + "Seu consumo" | "Hidratação" | Título duplicado |
| Anel grosso com "57%" em destaque | Anel SVG (G8) com "1.650" em destaque, "de 2.884 ml · 57%" e texto "Faltam…" / "Meta do dia batida" | Valor absoluto é o que o usuário age sobre |
| +250/+500/+600 e botão "Outro valor" em largura total | +250/+500/+750 e chip "Outro" na mesma fileira | O botão extra competia com as ações rápidas |
| "Histórico do dia · 3 registros" | "Histórico do dia" | A lista já mostra a contagem |

### Peso (`weight.tsx`)

| Antes | Depois | Motivo |
| --- | --- | --- |
| Eyebrow + "Sua evolução" + botão "Lembrete de pesagem" | "Peso"; lembrete como ícone no painel de registro | Ação secundária perdia menos espaço |
| 3 blocos iguais Inicial / Atual / Variação | Destaque: peso atual grande + `Delta` (G3) + "desde 61,0 kg em 10/10" | Hierarquia: o atual é o dado principal |
| Variações sempre verde (queda) / amarelo (alta) | Cor conforme objetivo (G3) | Mensagem errada para quem quer ganhar massa |
| Descrição longa no formulário | Dica curta abaixo do botão | Menos texto antes da ação |

### Medidas (`body-measurements.tsx`)

| Antes | Depois | Motivo |
| --- | --- | --- |
| Eyebrow "Medidas corporais" + "Suas medidas" | "Medidas" | Título duplicado |
| Seletor de músculos antes do gráfico | Gráfico logo após o período; seletor "Comparar" abaixo com chips coloridos (G9) e 4 itens visíveis | O dado aparece sem rolagem; legenda duplicada removida |
| Badges +cm em roxo, −cm em amarelo | Cor conforme objetivo e região do corpo (G3) | Significado correto |
| Painel "Última medição" | Data da última medição na descrição de "Nova medição" | Repetia os valores já exibidos como placeholder |
| "Primeira → última medição do período" | "No período selecionado" | Texto mais curto |
| Gráfico de linhas com todas as séries juntas + painel "Resumo por músculo" | Um bloco por músculo (`MeasurementTrend`): nome + `Delta` e barras com a medida real; só a barra em destaque (a última, ou a tocada) mostra valor e data, e o `Delta` vai do início até ela | Leitura sem conhecimento de gráfico: cada músculo tem a própria escala e o resumo deixa de ser repetido |
| Até 5 músculos comparados | Até 3 (`MEASUREMENT_COMPARISON_LIMIT`), sem aviso extra além do contador "3 de 3" | Menos informação ao mesmo tempo |
| Gráfico sem interpretação | Uma frase curta acima dos músculos (`describeMeasurementProgress`), ex.: "2 de 3 avançaram no objetivo de…"; some sem objetivo ou em manutenção | "Traduzir antes de visualizar": o leigo entende o que o número significa para ele |
| Formulário sem orientação | "Como medir" (`Disclosure`, aberto na primeira medição) com dicas gerais e o ponto de cada músculo; descrição mostra só a próxima medição (a cada 14 dias) | Medida feita do mesmo jeito é comparável; o usuário sabe quando voltar |

### Preferências (`preferences.tsx`)

| Antes | Depois | Motivo |
| --- | --- | --- |
| Eyebrow "Perfil e objetivos" + "Preferências" | "Preferências" | Título duplicado |
| Painel Treino com descrição "Resumo das suas preferências de treino" | Sem descrição (o título basta); passa a ser o único lugar com esse resumo | Duplicidade |
| Aviso longo de recálculo | "Ao salvar, recalculamos suas metas de calorias, macros e água." | Mais curto. Ficou no fim da página (acima do botão fixo) porque o rodapé `aboveDock` não tem fundo para uma legenda |

### Assinatura (`subscription.tsx`)

| Antes | Depois | Motivo |
| --- | --- | --- |
| Eyebrow + "Escolha seu plano" | "Assinatura" | Título duplicado |
| Painel "Plano atual: Gratuito" + badge "Plano atual" + botão "Seu plano" no card | Só "✓ Plano atual" em texto no card (G3.1) | Mesma informação três vezes |
| "Gerenciar pagamento" sempre visível | `ListRow` no fim, só para plano pago | Não faz sentido no gratuito |
| "Cobrado anualmente" | "R$ 238,80 cobrados por ano" | Total explícito |
| `InfoNote` de cancelamento | Legenda curta abaixo dos planos | Menos peso visual |

### Configurações (`settings.tsx`)

| Antes | Depois | Motivo |
| --- | --- | --- |
| Painéis "Conta" (com "Sair") e "Senha" separados | "Conta": Nome, E-mail e `ListRow` "Alterar senha" | Lista única |
| Notificações só salvavam ao tocar "Salvar" de outro painel | Cada interruptor salva na hora | Bug: alterações eram perdidas |
| Unidades/idioma/fuso com botão "Salvar" | Salvam ao mudar, com toast e reversão em caso de erro | Padrão de ajustes do iOS/Android |
| "Exportar" e "Excluir conta" como botões grandes | `ListRow` "Exportar meus dados" e `ListRow` danger "Excluir conta" | Hierarquia |
| "Sair da conta" no topo | Botão isolado no fim | Ação rara não deve abrir a tela |

---

## 4. Checklist para as demais telas

Ao criar ou revisar uma tela, verifique:

- [ ] A topbar não tem saudação (exceto Início) e há **um** título.
- [ ] Não há `eyebrow` repetindo o título.
- [ ] O subtítulo traz só contexto que não aparece abaixo.
- [ ] Há no máximo um botão `primary` visível por bloco.
- [ ] O botão usa uma das quatro variantes (`primary`, `outline`, `ghost`, `destructive`) — sem cor nova nem degradê em controle.
- [ ] Ações destrutivas estão no fim, como `ListRow tone="danger"` ou botão `destructive` dentro de confirmação.
- [ ] Nenhum dado aparece duas vezes na mesma tela, nem é resumo de outra tela (use `ListRow` como atalho).
- [ ] Números mostram consumido / meta com unidade; percentuais são detalhe, não destaque.
- [ ] Variações de corpo usam `getDeltaTone`.
- [ ] Conteúdo secundário está atrás de `Disclosure`.
- [ ] Ajustes salvam ao mudar e confirmam com toast.
- [ ] Gráficos aparecem antes dos seus filtros; se houver chips de seleção, eles carregam a cor da série.
- [ ] Valores fixos (quantidades, limites) estão em `src/constants/`.
- [ ] Nenhum dado é exibido em badge/pílula; variações usam `Delta` e status usam texto colorido (G3.1).

### Telas candidatas

| Área | Pontos a revisar |
| --- | --- |
| `diet/new` | Cabeçalho sem eyebrow; `StatCard` "Refeições" repete a contagem visível nos painéis — avaliar remover; ação "Escolher refeições" duplicada no rodapé e no corpo. |
| `workout/new`, `workout/execute` | Reaproveitar `WeekTrail`; um CTA por passo. |
| Preferências | O campo "Peso atual" duplica o registro da tela Peso — avaliar tirar daqui ou torná-lo só leitura com atalho. |

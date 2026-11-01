# Diretrizes de design — Movfit Mobile

Este documento registra o refinamento de design aplicado às telas de `src/app/(tabs)/` e define os padrões que devem ser levados ao restante do app (`(auth)`, `(onboarding)`, `diet/new`, `workout/*` e futuras telas).

A identidade visual não mudou: tema escuro roxo/índigo, painéis arredondados (`Panel`), Dock de vidro e tipografia extrabold nos títulos. O foco foi **hierarquia**, **remoção de duplicidade** e **leitura sem ambiguidade**.

---

## 1. Princípios

| Princípio | O que significa na prática | Referência |
| --- | --- | --- |
| Um título forte por tela | Topbar não compete com o título da página. Nada de eyebrow repetindo o assunto do título. | [Apple HIG — Navigation bars](https://developer.apple.com/design/human-interface-guidelines/navigation-bars) |
| Uma ação de destaque por contexto | No máximo um botão `primary` visível por bloco. Ações secundárias são `outline`/`ghost`; destrutivas vão para o fim da tela. | [Material — Buttons / emphasis](https://material.io/go/design-buttons) |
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

`src/components/Layout.tsx`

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

`src/components/Disclosure/` (composition pattern)

```tsx
<Disclosure.Root>
  <Disclosure.Trigger openLabel="Ver mais nutrientes" closeLabel="Ocultar nutrientes" />
  <Disclosure.Content>{...}</Disclosure.Content>
</Disclosure.Root>
```

Animação com `FadeIn`/`FadeOut` do Reanimated (respeita "reduzir movimento" automaticamente).

### G8 — `RingChart` em SVG

`src/components/Charts/RingChart.tsx`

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

`src/components/Charts/Chart/`: SVG puro (`react-native-svg` + `d3-shape` para as curvas), animações no UI thread com Reanimated. Não usar ECharts nem outra lib de gráficos pesada.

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
| `WeekStrip` (`src/components/workout/WeekStrip/`) | `Root`, `Day` | Semana em 7 colunas que cabem na largura (sem rolagem horizontal), com hoje, selecionado, descanso e concluído |
| `WorkoutSession` (`src/components/workout/Session/`) | `Root`, `Header`, `Content`, `Progress`, `Demo`, `ExerciseSummary`, `SetTable`, `Footer`, `SetTypeSheet`, `SetDetailsSheet`, `ExerciseList`, `GuideSheet` | Sessão de treino em foco por exercício (ver G14) |
| `SessionReport` (`src/components/workout/SessionReport/`) | `Root`, `Summary`, `Exercise`, `SetRow` | Detalhe de uma sessão concluída no histórico |

### G11 — Paleta: neutros com tom de roxo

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
- **Brilho da marca:** degradê vertical do roxo (`colors.topbar.glow` → `glowEnd`), aplicado atrás do cabeçalho fixo de todas as telas pelo `Screen`. Termina transparente para não criar emenda com o conteúdo.
- O avatar anuncia o progresso no leitor de tela ("Abrir sua conta. 37% do dia concluído").
- Referência: anéis de progresso diário do Apple Fitness e do Strava.

---

### G14 — Fluxo de treino: plano simples, sessão completa

- **Plano** (`workout/new`): por exercício, só **séries** e **descanso**, com arrastar para reordenar. Repetições, carga, tipo e notas ficam para a sessão; a faixa de repetições exigida pela API é enviada pelo nível de experiência.
- **Sessão** (`workout/execute`): um exercício por vez (região da demonstração com "Orientações", nome, "Última vez", tabela de séries). As séries são arrastáveis, e a lista de exercícios (botão no cabeçalho) também.
- **Linha da série**: `[alça] [sigla ▾] [kg] [reps] [✓]`. A sigla é o tipo (A aquecimento, P preparatória, número = válida, D drop-set, F falha) e abre o `SetTypeSheet`, uma lista agrupada em "Preparação" e "Séries válidas", com descrição. Abaixo da série atual e das concluídas aparece "Adicionar RIR ou nota", que abre o `SetDetailsSheet`. Os campos vazios mostram em cinza o valor da última sessão; concluir sem digitar reaproveita esses valores.
- **Série atual**: a próxima série pendente tem borda na cor da marca.
- **Descanso**: começa ao concluir a série (exceto antes de um drop-set) e aparece no rodapé, com +15s e Pular. Ao zerar, o rodapé mostra "Descanso concluído" com a próxima série e as ações "+30s" e "Ir para a próxima série". Com o app em segundo plano, o Android mostra uma notificação fixa com a contagem regressiva, e ao zerar chega a notificação "Descanso concluído" com as mesmas ações.
- **Histórico**: cada sessão concluída abre `workout/session/[id]`, com duração, volume, séries válidas e descanso, e cada exercício com suas séries (tipo, carga × reps, RIR e nota) e a variação de volume (`Delta`) em relação à sessão anterior.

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
| `(auth)` | Título único por tela; um CTA principal; links secundários como `ghost`. |
| `(onboarding)` | Progresso claro; resumo final (`Steps/Summary.tsx`) com `KeyValueRow` e atalhos para editar cada passo. |
| `diet/new` | Cabeçalho sem eyebrow; `StatCard` "Refeições" repete a contagem visível nos painéis — avaliar remover; ação "Escolher refeições" duplicada no rodapé e no corpo. |
| `workout/new`, `workout/execute` | Reaproveitar `WeekStrip`; um CTA por passo. |
| Preferências | O campo "Peso atual" duplica o registro da tela Peso — avaliar tirar daqui ou torná-lo só leitura com atalho. |

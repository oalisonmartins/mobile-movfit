# Telas do app no Doop, em tema escuro

Data: 2026-12-12

## Pedido

1. Desenhar no canvas Doop **Movfit** (`NxkKWChZaQ`) as telas do app atual, a partir do código e do tema do repositório.
2. "Faz todas as telas (tema escuro sempre)": todas as telas de `src/presentation/screens` entram no canvas, sempre com `data-doop-theme="dark"`.

Nada mudou no código do app. Este relatório é o único arquivo do repositório que foi alterado.

## Mudanças e motivos

### Tokens (design system do canvas)

- 53 tokens base copiados de `src/constants/theme.ts`, com os valores do claro como padrão e o tema `dark` como variante:
  - cores: `--color-background`, `card`, `dock`, `glass`, `ink`, `ink-2`, `muted`, `line`, `line-2`, `track`, `brand*`, `success*`, `info*`, `pink*`, `warning*`, `danger`;
  - `--font-sans` (Inter) e `--font-mono`;
  - a escala `--text-*`, `--spacing-*` e `--radius-*`.
  
  Motivo: o canvas segue o código, então uma mudança de token se propaga para todas as telas.
- Tokens criados pelas áreas para valores que a base não tinha:
  - Progresso: `--color-chart-1/2/3`.
  - Hoje e Hidratação: `--color-info-ink`, `--color-success-ink`, `--color-pink-ink`, `--color-unread-card`.
  - Treino: `--color-workout-featured*`.
  - Planos: `--color-plan-*`.
  - Perfil: `--color-featured*`.
  - Dieta: `--color-success-strong`, `--color-warning-ink`, `--color-scrim`.
  - Acesso: `--color-social-apple*`, `--color-wordmark-start/end`.

### Componentes compartilhados

- Componentes que espelham o app: Icon (65 ícones Lucide, pintados com `currentColor`), Button, IconTile, DoneBadge, Goal, AgendaRow, DockItem, Dock, StatusBar, BackHeader, IconButton, PageTitle, SectionLabel, Card, ListRow, TextField, Chip, SegmentItem, SegmentedControl e Switch. Os que existem no repositório têm `code.path` apontando para o arquivo real.
- **Button** ganhou a prop `icon` (check, plus, play, share, x, arrow-right, camera, barcode, trash, pencil, refresh) e as variantes `ghost`, `quiet` e `destructive`. Motivo: três áreas tinham contornado com CSS de tela a falta de ícone configurável e dessas variantes. `quiet` segue `button.quiet` do tema: fundo transparente e texto `ink`.
- **IconTile** passou a trocar o ícone conforme a `area`. Motivo: o tile de Dieta mostrava a gota da Hidratação.

### Componentes por área

- Acesso & Onboarding: AuthBrandMark, AuthHeader, AuthSocialButtons, AuthSwitchLink, AuthPasswordRule, AuthResultHalo, OnboardingTopbar, OnboardingStepHeader, OnboardingOptionCard, OnboardingWeekDay e OnboardingSummaryRow.
- Hoje / Hidratação / Avisos: TodayChecklistItem, HydrationEntry, NotificationsItem e WeeklyAreaRow.
- Dieta & Receitas: DietTabs, DietMacro, DietDay, DietMeal, FoodRow, DietFolder, RecipeCard e DietSearchField.
- Treino (sessão): WorkoutTrailDay, WorkoutExerciseRow, WorkoutSetRow, WorkoutStat e WorkoutSessionRow.
- Treino (planos): PlanSheet, PlanFolder, PlanNewCell, PlanWeekDay, PlanRangeRow, PlanWorkoutRow, PlanDayToggle, ExerciseRow, ExercisePickRow, PlanSetRow, PlanStepper e PlanMetricRow.
- Progresso: ProgressTabs e ProgressPeriodPill.
- Perfil: ProfileGoalsSummary, SubscriptionPlanCard e ProfileOptionCard.

### Frames (todos em 390 de largura, tema escuro)

| Página | Telas (id) |
| --- | --- |
| Acesso & Onboarding (`Ayl5HJMgbm`) | Boas-vindas `tKCPSU5wVc`, Entrar `p-0zW_Er5a`, Criar conta `X_xm9goOj3`, Esqueci a senha `9a9GU2RUXr`, Esqueci a senha — e-mail enviado `1bcHcKtBOM`, Nova senha `RdP2igQQY9`, Nova senha — link inválido `ZKwX9ftHsL`, Onboarding 1 — Objetivo `eba0SuHCCG`, Onboarding 2 — Seu corpo `poRUvE3YMv`, Onboarding 5 — Seu treino `J1vbp5YKQ0`, Onboarding — Plano pronto `_sa1bBxKIX` |
| Hoje, Hidratação & Avisos (`NxkKWChZaQ:page1`) | Hoje `ClAPl75jsE`, Hoje — primeiro dia `J6MfFF77jj`, Hidratação `aYy_mSEQwr`, Notificações `zPacCygzzc`, Resumo da semana `ndTri4IA6F` |
| Dieta & Receitas (`pVbjT7YWOT`) | Dieta — Hoje `wRHmBIW0dZ`, Dieta — Receitas `lGxlIwg5Fb`, Detalhe da dieta `2Sou--H5xp`, Editor de dieta `MC19uu0_jM`, Minhas dietas `A5-Ze0atdq`, Adicionar alimento `pB2jnsF_8X`, Leitor de código de barras `by1V5DqDFI`, Detalhe da receita `qa2SzXIlrP`, Editor de receita `yg2E1LP0fj` |
| Treino (`4OrrpNUBTH`) | Treino `c5jEdX2kAP`, Treino do dia `rGVYG83cgx`, Execução do treino `iePf5QwG1z`, Resumo do treino `Jg2RcT9PF3`, Compartilhar treino `61HxQtBIdZ`, Histórico de treinos `nZQROjY9eJ`. Na linha de baixo: Meus planos `Nhvta233Be`, Plano de treino `3zvIjqOmHG`, Editar plano `qPSgYQI5kH`, Treino do plano (dia) `IXO93oCckb`, Adicionar exercício `1-PU4ReOLt`, Exercício do plano `dxJIge_9jt` |
| Progresso & Medidas (`47qEE0HZEq`) | Progresso — Peso `tb02B91gSe`, Progresso — Medidas `AIifROlBti`, Nova medição `JnUwHptKLL` |
| Perfil & Configurações (`YZt_ZAFjFc`) | Perfil `igSzSC5nz1`, Configurações `enbabpNsSf`, Metas e preferências `1qvYNtG-AX`, Editar preferência — Objetivo `r9wYbBiHW1`, Saúde e gestação `9QK6Ccrf9x`, Alterar senha `zGjBk7wMUG`, Assinatura `U_MhBcrVR3`, Metas mais precisas `9DQedAsb8T`, Sua meta `Klzl9aOnLb`, Tela não encontrada `h1bfgCfq0v` |

Todas as telas de `src/presentation/screens` têm pelo menos um frame. As únicas exceções são `diet` e `recipes`, que no app são abas da mesma tela e aqui viraram dois frames.

### Correções da revisão

- **Página Treino:** a linha de planos estava em y=1100 e se sobrepunha à primeira linha, que tem frames de até 1400 de altura. Foi movida para y=1700.
- **Ícones e variantes do Button:** troquei os contornos feitos com CSS de tela pelas props novas do Button e apaguei o CSS desses contornos. Também adicionei ícones que tinham ficado de fora.
  - Progresso — Medidas: "Nova medição" com `icon="plus"`.
  - Treino do plano (dia): "Adicionar exercício" com `icon="plus"`.
  - Exercício do plano: "Adicionar série" com `variant="ghost"` e `icon="plus"`.
  - Treino e Treino do dia: "Começar treino" com `icon="play"`. Esses botões estavam sem ícone, não havia CSS de contorno.
  - Resumo do treino: "Compartilhar treino" com `icon="share"`. Também estava sem ícone.
  - Esqueci a senha — e-mail enviado ("Reenviar link") e Nova senha — link inválido ("Voltar para o login"): o CSS de contorno virou `variant="ghost"`, que é o visual de link na cor da marca que o fork tinha reproduzido.
- **Conferência visual:** vi as 50 telas pelos renders do Doop ou por screenshots e todas estão no tema escuro. Não encontrei corte, sobreposição, texto em inglês nem lorem ipsum.

## Pendências

- **Estados e sheets não desenhados:** vazio, carregando e erro. Ficaram de fora também os bottom sheets: hidratação personalizada e meta, produto do código de barras, menu da dieta, confirmações de sair, excluir conta e apagar dados, tipo de série, guia do plano e lembrete de pesagem.
- **Onboarding incompleto:** faltam os passos 3 (Rotina), 4 (Dieta) e 6 (Foco) e a tela "Montando seu plano".
- **Componentes duplicados:**
  - `ProfileOptionCard` e `OnboardingOptionCard` são o mesmo `OptionCard` do código e convém juntar os dois.
  - `OnboardingWeekDay`, `PlanWeekDay` e `PlanDayToggle` também se sobrepõem.
- **ListRow sem destaque de valor:** não há opção para pôr o valor da direita em destaque (ex.: kcal), e o CSS de tela não alcança dentro do componente. Também não há opção para linha sem ícone: a tela Perfil usa a classe `.noicon`.
- **BackHeader:** sempre mostra a seta de voltar. As telas que usam X (Adicionar exercício, resumo de treino novo) trocam o ícone com CSS de tela.
- **Iconify:** todos os ícones são carregados de `api.iconify.design`. Se o serviço cair, os ícones somem dos frames.
- **Dados fixos:** os dados de exemplo (Marina Costa, valores, fotos de banco de imagens) são ilustrativos. O card de compartilhamento usa cores fixas, porque é a imagem exportada.

---

# Rodada de 2026-12-13: estados, sheets e melhorias de UI/UX

## Pedido

1. "Pode fazer os estados de loading e etc.": desenhar carregando, vazio, erro, offline e os sheets que o código de cada tela realmente renderiza, além do que tinha ficado pendente.
2. "Coloque um subagent especialista em design mobile em paralelo para identificar melhorias na parte de UI/UX [...] Use as skills de design instaladas no projeto [...] não mude drasticamente o design do projeto." Foram duas passadas: a primeira com `ui-ux-pro-max`, a segunda com `impeccable`, `emil:apple-design` e `emil:emil-design-eng`.

O código do app continua sem mudanças. Só este relatório mudou no repositório.

## Mudanças e motivos

### Tokens novos

- `--color-shimmer`, `--color-danger-soft`, `--color-danger-text`: skeleton e erro. `danger-text` é o `palette.danger` do código, que dá contraste de 8:1 no escuro. O `--color-danger` do canvas segue o `dangerStrong`, usado como fundo de botão.
- `--color-danger-ink`, `--color-brand-bar`: Acesso e Onboarding.

### Componentes compartilhados novos

| Componente | Para quê | Código |
| --- | --- | --- |
| Skeleton | formas `line`, `title`, `tile`, `tile-sm`, `circle` e `block`; o block tem 128px, raio 24 e cor `track`, e respeita reduced motion | `page-skeleton` |
| ErrorState | card de erro com o botão "Tentar de novo" no tamanho padrão | `feedback/error-state.tsx` |
| EmptyState | arte, título, descrição e ações, com tom por área | `empty-state` |
| OfflineBanner | faixa de sem conexão | `offline-banner.tsx` |
| BottomSheet | alça, título, slot `aside`, X, `content` e `actions`; props `header="none"` e `close="false"` | `bottom-sheet` |
| ConfirmIcon | bloco de 52px dos sheets de confirmação, com tom | `bottom-sheet/confirm-icon.tsx` |

### Componentes compartilhados alterados

- **Button:**
  - prop `loading`: o spinner substitui o conteúdo e o botão mantém a largura;
  - variantes `destructive-quiet` e `featured`, iguais a `button.destructiveQuiet` e `button.featured` do tema;
  - ao pressionar, o botão vai a `scale(0.97)` em 160ms (`emil-design-eng`, feedback de toque). Com reduced motion, esse efeito fica desligado.
- **Chip:** `kind="check"` mostra um ✓ na escolha múltipla. Motivo: a seleção não pode depender só da cor (`impeccable`).
- **ListRow:**
  - `value-tone` (muted, strong, brand) para destacar valores como kcal;
  - `show-icon` para linhas sem ícone;
  - o tom `danger` usa `--color-danger-text` (contraste foi de 3,15:1 para 8,16:1).
- **BackHeader:** `back-icon="close"`, aplicado nas telas que usam `backIcon={X}` no código.
- **TextField:** a borda usa `--color-line-2` (contraste de 1,71:1 para 3,05:1) e o estado de erro usa `--color-danger-text`.
- **Switch:** o trilho desligado usa `--color-line-2` (contraste de 3,05:1).
- **SegmentItem:** altura de 40 para 44px, igual a `sizes.minTouch`.
- **NotificationsItem:** o não lido ganhou um ponto e a hora em destaque, para não depender só da cor.
- **Unificados:** `ProfileOptionCard` virou `OnboardingOptionCard` e `PlanDayToggle` virou `OnboardingWeekDay`; os dois antigos foram apagados.

### Componentes por área (novos)

- **Onboarding:** OnboardingActivityOption, OnboardingChecklistItem.
- **Treino:** WorkoutSetTypeBadge, WorkoutSetTypeOption.
- **Perfil:** SettingsSelectOption, ProfileChoiceOption, SettingsToast.

### Frames de estado por página (todos no tema escuro)

| Página | Qtde | Resumo |
| --- | --- | --- |
| Acesso & Onboarding | 17 | Onboarding 3 (Rotina), 4 (Dieta) e 6 (Foco); "Montando seu plano"; "Plano pronto" carregando e com erro. Entrar: erro de credencial, enviando e erro no login social. Criar conta: erros de validação. Fuso horário (sheet). Campos inválidos com toast. Esqueci a senha e Nova senha: enviando e salvando. Região aberta no passo 3. |
| Hoje, Hidratação & Avisos | 13 | Hoje: carregando, erro, offline e ações rápidas do +. Hidratação: carregando, erro, vazio, Outro valor, Meta e lembretes, Meta de hoje. Notificações: vazio. Resumo da semana: carregando e erro. |
| Progresso & Medidas | 10 | Progresso: carregando, erro, sem pesagens, lembrete de pesagem (sheet com Switch no `aside`). Medidas: carregando, sem medições, falta uma medição, nenhuma no período, erro no gráfico. Nova medição: carregando. |
| Dieta & Receitas | 33 | Carregando, vazio, erro e offline da Dieta. Sheets de opções, desativar, excluir, produto, digitar código, opções e apagar receita, descartar e quantidade. Dieta em uso. Permissão da câmera. Carregando e erro de Minhas dietas, Receitas e dos dois editores. Sheets de adicionar refeição, ajustes, renomear e "usar abaixo da meta". |
| Treino | 27 | Carregando, erro, sem plano, dia de descanso, offline e opções do plano. Vazios de histórico, planos e busca. Sheets de tipo de série, sair, concluir, guia, descanso, descartar e remover. Carregando e erro de Meus planos, Plano de treino e Editar plano. Detalhes da série e lista de exercícios da sessão. Tipo da série com "Remover série". |
| Perfil & Configurações | 28 | Carregando e erro de 7 telas. Sheets de sair, excluir conta, fuso, apagar dados de saúde, ritmo, percentual de gordura e ajuste sugerido. Toasts de senha alterada e erro. Seções Corpo e rotina, Alimentação e Treino do editor. Sheets de idioma e unidades. |

### Melhorias de UI/UX (mantendo roxo, Inter, cores por área, cards de raio 24 e o dock)

- **Áreas de toque de 44px:**
  - links "Esqueci a senha", "Alterar" (Onboarding 3), "Apagar dados de saúde" e "Excluir dieta";
  - dias da semana do lembrete de pesagem;
  - SegmentItem.
- **Contraste no escuro:** textos de perigo, borda dos campos, Switch e degradê sobre a foto no Detalhe da receita.
- **Fluxo:**
  - "Excluir conta" ficou num card separado em Configurações;
  - o CTA de "Plano pronto" fica em loading enquanto o plano carrega;
  - "Saúde e gestação" deixou o tom vermelho (vermelho fica só para ações destrutivas).
- **Hierarquia:**
  - totais com `value-tone="strong"` (Sua meta, Meta de hoje);
  - histórico da Hidratação alinhado à margem de 16px;
  - vazio da Hidratação alinhado à lista.
- **Contornos de CSS de tela trocados pelas props:**
  - Button: `loading`, `featured`, `destructive-quiet` e `icon`;
  - BottomSheet: `header` e `close`/`aside` (Lembrete de pesagem e produto do Adicionar alimento refeitos);
  - ListRow: `show-icon`;
  - BackHeader: `back-icon`.

### Correções da revisão final

- **Medidas — falta uma medição (`LNfTDlZfXs`):** "Nova medição" voltou a `primary`. No código (`progress-header.tsx`) ele é sempre `Button size="sm"` primário com ícone +.
- **Detalhe da dieta — usar abaixo da meta (`R6BO8bPPW5`):** voltei à ordem do código (`use-diet-sheet.tsx`): "Usar mesmo assim" primário, "Ajustar antes de usar" ghost e "Cancelar" quiet. A inversão que a segunda passada tinha feito é decisão de produto e ficou como recomendação.
- **`.noicon`:** removi as classes e a regra que sobravam em Configurações (`enbabpNsSf`), sair (`2CuZ8dNf2v`), excluir conta (`mf4b0_7k01`), fuso (`tPGNJ_td-V`) e Metas mais precisas (`9DQedAsb8T`). O peso 600 não vem do código: o `Settings.Row` usa `bodyLg` em qualquer caso.
- **Configurações e sheets:** os textos agora seguem `src/constants/labels.ts`: "Métrico (kg, cm, ml)" e "Português (BR)".
- **Sheets de confirmação (bsU9tH5S_Q, pjY3e9uZoH, 5q-lA72PgU, pz0WDQWgtk, 7Gyo6BxPy6, fcAn0RNx3C, 47huFpduqs):** nenhuma escondia o cabeçalho com CSS. Sem ícone, a `ConfirmSheet` do código mostra título e X, então estão corretas.
- **Conferência visual:** os 4 carregamentos de Perfil e as telas novas da metade B estão certos. Conferi também amostras de Hoje, Dieta, Treino, Perfil e Acesso depois das mudanças em Chip, Skeleton e Button: sem quebra, tudo no escuro e com a identidade mantida.

## Recomendações para levar ao código do app

1. Usar `hitSlop` para chegar a 44px em chips, botões pequenos, pílulas de período e ícones de linha (remover, cadeado, steppers), sem mudar o tamanho visual.
2. Ação destrutiva em card separado em Configurações.
3. Indicar o não lido em Notificações com algo além da cor.
4. Dar contraste de 3:1 à borda do input (`input/styles`) e ao trilho do Switch desligado.
5. Nos links destrutivos, usar `palette.danger` no escuro e área de toque de 44px.
6. `ChoiceChip`: criar uma variante de escolha múltipla com ✓ (Restrições, Alergias, Foco).
7. Deixar o CTA de "Plano pronto" em loading ou desabilitado enquanto as metas carregam.
8. Pressionar o Button com `scale(0.97)` via Reanimated, respeitando reduced motion.
9. Usar a cor `track` nos blocos grandes do `PageSkeleton`.
10. `Settings.Row` com tom `danger` só em ações destrutivas.
11. Decidir se "Ajustar antes de usar" deve ser o botão principal da confirmação de dieta abaixo ou acima da meta.
12. Desabilitar "Criar conta" enquanto houver regra de senha pendente (decisão de produto).
13. Escurecer mais o topo da foto no Detalhe da receita.

## Pendências

- **Erros do login social:** só o aviso do Play Services foi desenhado. Os de código 10, sem rede e "já em andamento" mudam só o texto.
- **Sheets não desenhados:** "Criar tipo de refeição", "usar dieta acima da meta" (mesmo layout, só o título muda) e editar registro de água (igual a "Outro valor").
- **Chips de "Comparar" em Medidas:** não usam a cor de cada série do gráfico.
- **Recuo do TextField:** sem ícone, o campo fica com recuo grande à esquerda (Hidratação — Outro valor).
- **Componentes de área genéricos:** `SettingsToast` é um toast genérico com prefixo de área. O banner de erro de credencial e o toast do Onboarding são HTML de tela. Vale um componente Toast compartilhado.
- **Iconify:** os frames continuam dependendo de `api.iconify.design`.

# Rodada 3 — 2026-12-13: pendências do canvas e melhorias levadas ao código

## Pedido

Concluir as pendências do canvas e, em paralelo, levar ao código do app as melhorias de UI/UX validadas no canvas.

## Mudanças e motivos

### Canvas

- **Toast compartilhado (`cmvrx6id66`):** criado a partir de `themed-toaster.tsx` e `toast-icon.tsx`, com os tons success, error, info, warning e removed e ação opcional. Token novo `--color-toast`. Passaram a usá-lo os frames `0kGQ-WcUXR`, `WFueDA3t9S`, `u0DAskZ44o` e `-N1YmVLK3I`. O `SettingsToast` ficou sem uso e foi removido.
- **TextField:** sem ícone, o espaço do ícone some e o texto não fica mais recuado.
- **Chip:** nova prop `tone` (`brand`, `chart-1`, `chart-2`, `chart-3`), usada nos chips "Comparar" de Progresso — Medidas com as cores das séries do gráfico.
- **Telas novas:**
  - Entrar — erros do login social, com as variações (`ANjfL5yYAa`)
  - Detalhe da dieta — usar acima da meta (`0Vb5oX4OeW`)
  - Editor de dieta — nova refeição (`kaY5HA1Jzr`)
  - Hidratação — editar registro (`LWEW60kxWr`)
- **Ajustes para seguir o código:**
  - Adicionar alimento — produto (`4C0Pvie3G8`): o sheet voltou a mostrar o botão fechar, porque o `food-sheet` usa `hasCloseButton` com o valor padrão `true`.
  - Hidratação — Meta de hoje (`tZFs2HXN7a`): saiu a linha "Total", que não existe no `goal-breakdown-sheet.tsx`.

### Código

| Arquivo | Mudança | Motivo |
|---|---|---|
| `components/shared/button/styles.ts`, `button/root.tsx` | O encolhimento ao pressionar (`pressedScale`) virou um estilo à parte e é desligado com `useReduceMotion` | Respeitar a preferência de reduzir movimento |
| `components/shared/input/chip-toggle.tsx` | `hitSlop={CHIP_HIT_SLOP}` | Área de toque de 44 |
| `components/shared/settings/row.tsx` | Prop `isValueStrong`: valor em `bodyStrong` e `primary` | Destacar valores principais |
| `screens/target-overview/index.tsx` | `isValueStrong` nas linhas de kcal por dia | Hierarquia em "Sua meta" |
| `screens/settings/index.tsx` | "Excluir conta" numa seção própria | Afastar a ação destrutiva das outras ações |
| `screens/precision/index.tsx` | "Saúde e gestação" passou de `danger` para `pink` | Reservar o vermelho para ações destrutivas |
| `components/screens/notifications/notification-item.tsx` | A hora fica em destaque e um ponto da marca aparece no aviso não lido | O não lido deixa de depender só da cor |
| `hooks/screens/use-onboarding.ts` | O botão do resumo fica em loading enquanto o progresso de nutrição e hidratação carrega (`useIsFetching`) | Impedir o toque antes de o plano estar pronto |
| `screens/signin/index.tsx` | Padding vertical do link "Esqueci a senha" de 6 para 12 (44 no total) | Área de toque mínima |
| `components/screens/progress/period-pills.tsx`, `constants/progress/period-pills.ts` | `hitSlop` vertical calculado a partir de `sizes.minTouch` | Área de toque de 44 |
| `components/screens/recipe-detail/recipe-hero.tsx` | Gradiente escuro no topo, só quando há foto | Deixar a status bar e os botões legíveis sobre a imagem |

**Já estavam corretos no código:**
- ChoiceChip com ✓ e `CHIP_HIT_SLOP`, e uso de `mode="checkbox"` em restrições, alergias e foco.
- Button `sm` com `hitSlop`, SegmentedControl compacto e Stepper com área de toque mínima.
- Borda do Input e trilho do Switch desligado em `line2`.
- PageSkeleton já em `track`.
- `Settings.Row` com `isDestructive` usado só em "Excluir conta".
- Links destrutivos com `destructiveQuiet`.
- Lembrete de pesagem com o Switch no cabeçalho, sem X e dias de 44.
- Aviso de hidratação vazia dentro do card da lista.
- Botão "Alterar" da região com 44.

**Descartado:** "Total" da hidratação, porque não existe no código.

**Verificação:** `pnpm lint` e `pnpm typecheck` sem erros. Nada foi testado em aparelho. Sem commit.

## Pendências

- O Button continua com o encolhimento instantâneo, sem animação Reanimated de 150 ms, para não trocar o `Pressable` usado em mais de 100 lugares.
- Decisões de produto: botão principal da confirmação de dieta abaixo ou acima da meta, e "Criar conta" desabilitado enquanto houver regra de senha pendente.
- Os frames continuam dependendo de `api.iconify.design`.

## Rodada 4 — 2026-12-13: telas novas e pesquisa

### Pedido

1. Tela de Composição corporal (IMC, % de gordura, massa magra, massa gorda e dados importantes).
2. Tela de Atividade (passos e afins).
3. Fluxos novos a partir da pesquisa `docs/research/2026-12-13-user-needs-research.md`.
4. Aprimorar ou remover funcionalidades conforme a pesquisa (itens B e C).
5. Restrições: tema escuro sempre e "não mude drasticamente o design do projeto, apenas aprimorado".

### Decisões do usuário aplicadas

- **"Usar mesmo assim"** como ação da confirmação de dieta abaixo ou acima da meta. Já estava no código (`9597013`, `use-diet-sheet.tsx`) e orienta o tom neutro do item B4.
- **"Criar conta" desabilitado** enquanto houver regra de senha pendente. O código foi commitado na branch `feat/ui-ux-improvements` (`9b7d625`). No canvas, o Button ganhou `disabled="true"` (fundo `track`, texto `muted`). Os frames "Criar conta" (`X_xm9goOj3`) e "Criar conta — erros de validação" (`tJFMy5iV-M`) agora usam esse estado.

### Commits da branch (`git log --oneline main..HEAD`)

```
596bd5e docs: add the doop dark screens task report
9b7d625 feat(auth): disable signup until every password rule passes
49611f6 feat(onboarding): show loading on the summary cta while goals load
498964e fix(recipes): darken the hero top for status bar legibility
bc033d4 feat(notifications): mark unread items with a dot and bold time
33354fd feat(settings): highlight target values in settings rows
c227df2 fix(settings): isolate account deletion and drop misused danger tone
f88deea feat(button): skip the press scale when reduce motion is on
e786263 fix(ui): enlarge small touch targets to the minimum touch size
```

Nenhum commit nesta rodada. As mudanças ficaram só no canvas.

### Frames criados ou alterados

**1. Composição corporal** (página Progresso & Medidas)

| Frame | Motivo |
|---|---|
| Composição corporal (`w4DPOC8Peu`) | Tela principal: massa gorda e massa magra, tendência em 90 dias, % de gordura e IMC em faixas, relação cintura-altura e índice de massa magra |
| Composição corporal — carregando (`pQ6W-VD7v_`) | Estado de carregamento |
| Composição corporal — sem % de gordura (`r6XPV1QNlP`) | Mostra só o IMC e pede o % de gordura (estimar pelas medidas ou informar) |
| Composição corporal — erro (`8oE3XtC7qi`) | Estado de erro |
| Composição corporal — Como calculamos (`0BKlzSuSle`) | Fórmulas e orientação de como medir |
| Progresso — Peso — com entrada Composição (`cDVW7RU3is`) | Ponto de entrada a partir do Peso |

**2. Atividade** (página Hoje, Hidratação & Avisos)

| Frame | Motivo |
|---|---|
| Atividade (`qZqYwZNg2I`) | Anel de passos, distância, média de 7 dias, dias na meta e barras da semana |
| Atividade — Meta de passos (`P-SFsJ0i52`) | Escolha da meta, com 7.000 passos recomendados |
| Atividade — carregando (`nm2fu8ayjP`) | Estado de carregamento |
| Atividade — permissão negada (`YptG_zBcy4`) | Passo a passo para liberar o acesso no app Saúde |
| Atividade — sem suporte ou sem dados (`EhNahlVkLx`) | Aparelho sem Health Connect ou sem passos |
| Atividade — erro (`65x0ZTvnMm`) | Estado de erro |
| Hoje — com entrada Atividade (`DUvSVbydF_`) | Card de passos em Hoje |

**3. Novos fluxos** (página "Novos fluxos", `vzhN1AZocF`)

| Item | Frames | Motivo (pesquisa) |
|---|---|---|
| A1 Repetir refeição ou dia | `Lw37mx5FZv`, `HI8VVMRiXl`, `wcIA2PmNMO`, `RezYEYBn9g` | Quem come parecido todo dia hoje precisa registrar tudo de novo |
| A2 Histórico do exercício | `berASDHCMw`, `DJpeTUreDV`, `KCLGXzOhWm` | Ver "como fui da última vez", os recordes e a curva de 1RM por exercício |
| A3 Check-in semanal | `8K15sETTWp`, `EBGQ1oETqk`, `WtmlB-LKWl`, `POzk9wWeB6`, `ktwmc1OREC` | Juntar pesagem, resumo da semana e ajuste da meta num fluxo guiado |
| A4 Fotos de progresso | `L3azhh8gpu`, `Y3KwwjbpxZ`, `m6juJUpmSP`, `EI4jgMI5U2`, `bCf_VCL6Py` | Mostrar a mudança que a balança não mostra, com privacidade explícita |
| A5 Lista de compras | `rshZ8bDcvt`, `0393Scrb0k`, `TaFePwXwsJ`, `0CEvJKnZIe` | Transformar a dieta planejada em compras |

**4. Aprimoramentos e remoções**

| Item | Frames | Motivo |
|---|---|---|
| B1 Editar e excluir alimento registrado | `wiSM3TI4u5`, `gQik0b3459` (Dieta) | Um registro errado hoje fica para sempre |
| B4 Tom neutro acima da meta | `MikO1upYiG` (Dieta), `VscxLAkdAP` (Hoje) | Passar da meta não usa vermelho nem linguagem de erro, só o próximo passo |
| B2 Excluir peso registrado | `C-aAQLiz0H`, `phhLWKLqXN` (Progresso) | Um peso digitado errado distorce o gráfico e a meta adaptativa |
| B5 Sequência com tolerância | `KAVfWtr-1Y` (Treino) | Mostrar consistência e recorde em vez de zerar a sequência |
| C1 Assinatura fora do Perfil | `k6KXOqdEA6` (Perfil) | Remove um item sem função hoje |

**Descartado:** C2 (linhas de nome e e-mail sem chevron), porque no código nome e e-mail não aparecem como linhas.

### Componentes e tokens novos

- **Composição:** `BodyCompositionRangeBar`.
- **Atividade:** `ActivityStepsRing`, `ActivityDayBar`, `ActivityStat`, `ActivityTodayCard`, e os tokens `--color-activity`, `--color-activity-soft` e `--color-activity-ink`.
- **Novos fluxos:** `RepeatMealItem`, `ExerciseHistoryRecord`, `ExerciseHistorySession`, `CheckInProgress`, `ProgressPhotoThumb`, `ProgressPhotoDay`, `ShoppingListItem`.
- **Button:** estado `disabled="true"` e, nesta revisão, o ícone `copy`.

### Dependências de backend por item

| Item | Backend |
|---|---|
| Composição corporal | Nenhuma nova: usa peso, altura, medidas e o % de gordura do perfil. Uma série histórica de % de gordura pode pedir um campo próprio |
| Atividade | Nenhuma: os passos vêm do HealthKit ou do Health Connect no aparelho |
| A1 Repetir | Funciona com `POST /nutrition-entries/me`, uma chamada por item. O ideal é um endpoint em lote. O "Desfazer" depende do DELETE de B1 |
| A2 Histórico do exercício | Nenhuma: usa `GET /workouts/sessions/me` com `from` para intervalos maiores que 90 dias |
| A3 Check-in | Nenhum endpoint novo. Talvez um campo de "último check-in", que pode ficar no aparelho |
| A4 Fotos | v1 só no aparelho. Sincronizar exige uma entidade de foto (usa `POST /uploads/images`) e a exclusão junto com a conta |
| A5 Lista de compras | Nenhuma: calculada e salva no aparelho |
| B1 | **Precisa** de `PATCH` e `DELETE /nutrition-entries/me/:id` |
| B2 | **Precisa** de `DELETE /weight-logs/me/:id` |
| B4, C1 | Nenhuma |
| B5 | Usa a `consistencyPercentage` que a API já devolve. Falta confirmar no servidor que dias de descanso não quebram a sequência |

### Correções da revisão final

- **Button:** ganhou o ícone `copy` (`lucide/copy`, só na enum e no CSS, rev 8). "Copiar 3 refeições" (`wcIA2PmNMO`) agora usa esse ícone no lugar do check.
- **Criar conta** (`X_xm9goOj3`) e **Criar conta — erros de validação** (`tJFMy5iV-M`): o botão "Criar conta" agora usa `disabled="true"`, porque há regra de senha pendente.
- **Hoje — acima da meta de calorias** (`VscxLAkdAP`): a linha de Água dizia "Faltam 1,2 L" com 1,9 de 2,5 L. Agora diz "Faltam 0,6 L".
- **Página "Novos fluxos":** as linhas A3, A4 e A5 desceram 256 px. O histórico A2 tem 1096 px e ficava a 4 px da linha seguinte. Agora o espaço entre as linhas é o mesmo das outras.

### Verificado sem mudança

- Os 43 frames da rodada foram conferidos por screenshot, incluindo `cDVW7RU3is`. Todos estão em tema escuro, sem cortes, e os textos em PT-BR estão com os acentos certos.
- Os frames montam a tela com os componentes do canvas.
- Nenhum outro frame sobreposto em nenhuma página.
- Em "Peso excluído" (`phhLWKLqXN`), a última linha fica atrás do Dock com o degradê, o que parece rolagem. Ficou como está.
- Os chips de pose do A4 usam o tom da marca (roxo), porque o Chip não tem tom rosa. Ficou como está.

### Pendências

- Os itens A6 (calculadora de anilhas), B3 (favoritos e refeições salvas) e B6 (sessão sem sinal) da pesquisa não foram desenhados nesta rodada.
- As telas novas ainda não estão no código do app.
- O time de backend precisa receber as dependências da tabela acima, principalmente B1 e B2.
- Detalhes pequenos que ficaram como estão:
  - O Perfil mostra a meta de 1.850 kcal, e o resto do canvas usa 2.100 kcal.
  - Em "Comparar fotos", a perda de peso usa o ícone `trend` (seta para cima), porque o `Icon` não tem a seta para baixo.
  - O sheet "Copiar outro dia" não tem a tela de fundo atrás do scrim.
- O uso de cores só por tokens foi conferido por amostragem nos frames lidos, e não em todos.
- Os frames continuam dependendo de `api.iconify.design`.

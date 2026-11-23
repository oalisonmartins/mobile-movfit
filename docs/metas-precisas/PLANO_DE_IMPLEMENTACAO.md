# Plano de implementação: metas precisas — Movfit Mobile

Este plano leva para o app o que o backend ganhou em novembro de 2026: metas de calorias e macros mais precisas, sugestões de ajuste pela evolução, meta por dia de treino, porções calculadas automaticamente na dieta, meta de água que muda sozinha (treino, gestação e clima) e dados opcionais para aumentar a precisão.

- **Design:** página **"12 · Metas precisas"** do canvas, em `docs/redesign/canvas/` (uma tela por arquivo `.dc.html`, código no nome). As telas adaptam as que já existem: mesmos tokens, componentes e regras do `docs/DESIGN_GUIDELINES.md`. Nenhum componente visual novo foi inventado.
- **Backend de referência:** `CLAUDE.md` do repositório da API, seções `macro-target`, `hydration (meta de água)`, `weather`, `health-profile e step-count` e `diet/meal-planner`.
- **Arquitetura:** a mesma do `docs/redesign/PLANO_DE_IMPLEMENTACAO.md`. Rota em `src/app`, Screen em `src/screens`, hook de tela em `src/hooks/useNomeDaTela.tsx`, hooks de dados em `src/hooks/queries|mutations/<área>`, chamadas de API em `src/services`, textos em `src/copies/screens`.

---

## 1. Decisões de produto (já tomadas)

| Tema | Decisão | Efeito no app |
| --- | --- | --- |
| Meta de calorias e macros | Nunca muda sozinha pela evolução. O app **sugere** e só aplica com aceite. | Folha "Ajuste sugerido" (D11). Recusar não muda nada. |
| Mudanças feitas pela pessoa | Peso, objetivo, rotina e dados opcionais recalculam a meta na hora, como antes. | Depois de salvar, invalidar as queries de meta e de progresso. |
| Porções ao aceitar | O backend recalcula as porções de todas as dietas. A pessoa não decide nada técnico. | Depois de aceitar, invalidar as queries de dieta. Nenhuma tela extra. |
| Meta por dia de treino | Opcional (desligada por padrão), só para macros. Muda só o carboidrato. | Interruptor em "Sua meta" (D10) e linha "Dia de treino" na Dieta (D1b). |
| Meta de água | Muda sozinha: treino do dia, gestação/lactação e calor. | Linha "+1 L hoje" e folha com a composição (A2/A3). |
| Clima | Localização **aproximada** (cerca de 10 km), enviada pelo app. Dados da MET Norway, com atribuição obrigatória. | Permissão de localização aproximada e texto "Previsão do tempo: MET Norway". |
| Dados de saúde | Sensíveis (LGPD), só com consentimento explícito. | Tela própria com caixa de consentimento (U7). |
| Passos | Apple Health (iOS) e Health Connect (Android). | Permissão de leitura de passos e envio diário. |
| Menores de 18 anos | Aceitos; o backend aplica fórmulas e travas próprias. | Nada muda no app. |

---

## 2. Telas

| Código | Tela | Adapta | O que entra |
| --- | --- | --- | --- |
| `D1b-DietaMetaDoDia` | Dieta: o dia | `D1-Dieta` | Rótulo da dieta leva para "Sua meta"; linha "Dia de treino · +180 kcal, só em carboidrato" abaixo do consumo; cartão "Ajuste sugerido na sua meta" quando há sugestão pendente. |
| `D10-SuaMeta` | Sua meta | `U2-Preferencias` (resumo) + `U4-Configuracoes` (interruptores) | Calorias e macros (com fibra); metas de treino/descanso; "Como calculamos" (basal, gasto, ritmo); "Precisão da meta" com o nível e os dados que faltam; interruptores das duas permissões. |
| `D11-SugestaoMeta` | Ajuste sugerido | `D5-MenuDieta` (folha) | Atual → nova meta, ritmo real × planejado, base do cálculo, aviso de que as porções se ajustam, "Aceitar nova meta" e "Manter a atual". |
| `D12-PorcoesAutomaticas` | Nova/editar dieta | `D9-NovaDieta` | Resumo com os três macros; quantidade calculada marcada com ✦ e medida caseira; alimento fixado com 🔒; status da refeição ("Na meta" / "Faltam 24 g de proteína"); conflito com restrição; sugestões de alimentos com "+". |
| `D13-QuantidadeAlimento` | Quantidade do alimento | Folha do editor | Controle segmentado "Calcular para mim" × "Definir quantidade" (medida caseira ou gramas). |
| `A2-HidratacaoMetaDoDia` | Água | `A1-Hidratacao` | Meta do dia e a linha "+1 L hoje: calor e treino". |
| `A3-ComposicaoMeta` | Meta de água hoje | Folha | Base, treino, gestação/lactação e calor (sensação térmica); interruptor "Ajustar pelo clima"; atribuição MET Norway. |
| `U2b-Preferencias` | Metas e preferências | `U2-Preferencias` | O resumo de calorias leva para "Sua meta"; nova linha "Metas mais precisas" com o nível de precisão. |
| `U6-MetasPrecisas` | Metas mais precisas | `U2-Preferencias` (lista) | Corpo e objetivo (% de gordura, ritmo, data da meta, quanto sua); Treino (estilo, cardio); Do seu celular (passos, clima); Saúde. "Não informado" quando vazio. |
| `U6b-QuantoVoceSua` | Editar um dado | Folha com `OptionCard` | Exemplo do padrão de edição de cada dado opcional, sempre com a opção "Não sei" (envia `null`). |
| `U7-Saude` | Saúde e gestação | Formulário | Momento (nenhum, gestante, amamentando), data prevista do parto, diabetes, doença renal, restrição de líquidos, consentimento obrigatório e "Apagar dados de saúde". |
| `H3b-NotificacoesMetas` | Notificações | `H3-Notificacoes` | Dois tipos novos: "Dia quente" (água) e "Ajuste sugerido na sua meta". |

Regras de design que valem para todas (do `DESIGN_GUIDELINES.md`):

- Um botão `primary` por bloco. Em D11, "Manter a atual" é `ghost`.
- Nada de badges. Nível de precisão e status da refeição são texto colorido (`captionStrong`).
- Verde só para "Na meta". O que falta usa `warning` (é aviso, não erro).
- Números em coluna com `tabular-nums`.
- Dados pouco consultados ficam em folhas: composição da água, sugestão e edição de um dado.

---

## 3. Mapa de dados

### Endpoints novos ou alterados

| Método | Rota | Uso no app | Hook |
| --- | --- | --- | --- |
| GET | `/me/macro-target` | D10, D1b (sugestão pendente), U2b (precisão) | `useMacroTarget` (query) |
| PATCH | `/me/macro-target/settings` | Interruptores de D10 | `useUpdateMacroTargetSettings` |
| POST | `/me/macro-target/suggestions/:id/accept` | D11 → responde igual ao GET | `useAcceptMacroTargetSuggestion` |
| POST | `/me/macro-target/suggestions/:id/reject` | D11 (204) | `useRejectMacroTargetSuggestion` |
| POST | `/diets/portions` | D12: prévia das porções, sem gravar | `useDietPortionsPreview` (mutation com debounce) |
| POST/PUT | `/diets`, `/diets/me/:id` | Já existentes; agora aceitam alimento **sem** `amount` | `useCreateDiet` / `useUpdateDiet` |
| GET | `/hydration-logs/me/progress` e `/hydration-logs/me` | Agora trazem `goalBreakdown` | `useHydrationProgress` / `useHydrationLogs` |
| PUT/DELETE | `/profiles/me/location` | Ligar/desligar clima e atualizar a coordenada | `useUpdateLocation` / `useDeleteLocation` |
| PUT | `/me/step-counts` | Envio de passos (até 31 dias, até 60 dias atrás) | `useSyncStepCounts` (sem UI) |
| GET/PUT/DELETE | `/me/health-profile` | U7 | `useHealthProfile`, `useUpsertHealthProfile`, `useDeleteHealthProfile` |
| PATCH | `/profiles/me` | Agora aceita `bodyFatPercentage`, `sweatLevel`, `weightChangePace`, `targetDate` (todos aceitam `null`) | `useUpdateProfile` |
| PATCH | `/workouts/preferences/me` | Agora aceita `trainingStyle`, `weeklyCardioMinutes` | mutation existente de preferência de treino |
| POST | `/onboarding` | Aceita os mesmos campos opcionais | Não muda a UI do onboarding (ver seção 6) |

### Formatos que o app vai ler

- `macroTarget.trainingDay` / `restDay`: `{ calories, carbohydratesInGrams }` ou `null` quando a meta por dia está desligada.
- `calculation`: `basalMetabolicRateInKcal`, `maintenanceInKcal`, `expectedWeeklyWeightChange` (no `unitSystem`, negativo = perda).
- `confidence`: `{ level: "LOW" | "MEDIUM" | "HIGH", missingData[] }`, com `missingData` em `BODY_FAT_PERCENTAGE`, `DAILY_STEPS`, `TRAINING_STYLE`, `WEIGHT_CHANGE_PACE`, `EVOLUTION_CALIBRATION`. Cada item vira uma linha de D10 que abre o campo certo em U6. `EVOLUTION_CALIBRATION` não tem campo: vira um texto ("Fica mais precisa com o tempo, se você permitir as sugestões").
- `pendingSuggestion`: `{ id, method, currentCalories, suggestedCalories, observedWeeklyWeightChange, expectedWeeklyWeightChange, averageDailyIntakeInKcal, createdAt }` ou `null`. `method` muda o texto da base: `INTAKE_BALANCE` = "Seu peso e sua alimentação registrados"; `WEIGHT_TREND` = "A tendência do seu peso".
- `goalBreakdown`: `{ base, training, pregnancyOrLactation, climate, maxApparentTemperatureInCelsius }` no `unitSystem`, ou `null` em registros antigos (aí a folha A3 não abre). As linhas com valor 0 ou `null` não aparecem.

### Chaves de query (`src/lib/query/keys.ts`)

- Nova `keys.macroTarget.me()`.
- Nova `keys.healthProfile.me()`.
- Invalidações:
  - Aceitar sugestão: `macroTarget`, `nutritions.all()`, `diets` (todas as dietas e refeições), `users.me`.
  - Mudar settings: `macroTarget` e `nutritions.all()` (a meta do progresso muda com a meta por dia).
  - Salvar perfil, preferência de treino ou saúde: `macroTarget`, `nutritions.all()` e `hydrations.all()`.
  - Enviar passos: `macroTarget`.
  - Localização: `hydrations.all()`.

---

## 4. Ordem dos blocos

Cada bloco é entregável sozinho, nesta ordem (os primeiros não dependem de nada nativo):

1. Tipos, services e hooks de dados
2. Sua meta (D10) e atalho em Preferências (U2b)
3. Sugestões pela evolução (D1b cartão + D11 + SSE)
4. Meta por dia de treino (D1b linha)
5. Água: composição da meta (A2/A3)
6. Metas mais precisas e dados opcionais (U6/U6b)
7. Saúde e gestação (U7)
8. Porções automáticas no editor de dieta (D12/D13)
9. Clima: localização aproximada (nativo)
10. Passos: Apple Health e Health Connect (nativo)
11. Notificações (H3b) e acabamento

---

## 5. Blocos em detalhe

### Bloco 1 — Tipos, services e hooks de dados

- `src/types/macro-target.ts`: `MacroTarget`, `MacroTargetSettings`, `MacroTargetSuggestion`, `MacroTargetConfidence`, `MissingData`.
- `src/types/health-profile.ts`.
- Atualizar `src/types/profile.ts`, preferência de treino e hidratação (`goalBreakdown`).
- Enums em `src/enums`, espelhando o backend: `TrainingStyle`, `SweatLevel`, `WeightChangePace`, `ReproductiveStatus`, `StepCountSource`, `ConfidenceLevel`.
- Services novos: `macro-target-service.ts`, `health-profile-service.ts`, `step-count-service.ts`, `location-service.ts` (rotas `/profiles/me/location`).
- Atualizar `diet-service.ts` (`previewPortions`), `profile-service.ts` e `hydration-service.ts`.
- Queries e mutations listadas na seção 3, com as invalidações definidas.
- Atualizar `docs/API_MAP.md`. Remover a observação de que "mudar o perfil pode não refletir imediatamente": o backend agora recalcula a cada leitura.
- **Commit:** `feat(api): add macro target, health and step count services`

### Bloco 2 — Sua meta (D10) e Preferências (U2b)

- Rota `src/app/macro-target/index.tsx`, `src/screens/macro-target`, `src/hooks/useMacroTarget.tsx` (hook de tela) e `src/copies/screens/macro-target.ts`.
- Componentes, reaproveitando os que já existem:
  - `GoalsSummary` com 4 metas (troca Água por Fibra).
  - `Settings.Section`/`Settings.Row` para "Como calculamos" e "Precisão" (as linhas do cálculo não têm chevron).
  - `Settings.SwitchRow` para as permissões.
- Formatar `expectedWeeklyWeightChange` com o `unitSystem` (`kg/sem` ou `lb/sem`), sinal e vírgula. Se for 0: "Manter o peso".
- Interruptores com atualização otimista e rollback (padrão de `src/lib/query/optimistic`). Desligar "Sugerir ajustes" remove `pendingSuggestion` do cache, porque o backend recusa a pendente.
- `U2b`: o resumo de calorias vira atalho para D10 e entra a linha "Metas mais precisas" (descrição: nível + quantos dados faltam).
- **Commit:** `feat(macro-target): add macro target screen`

### Bloco 3 — Sugestões pela evolução

- D1b: cartão (`Settings.Row` dentro de um painel, ícone `sparkle` em `brand`) entre o orçamento de calorias e os macros, só quando `pendingSuggestion !== null`. Toque abre D11.
- D11: `BottomSheet` com o comparativo, as três linhas e os dois botões.
  - Aceitar: chama `accept`, aplica a resposta direto no cache de `macroTarget` (é o mesmo corpo do GET) e invalida dieta e progresso. Toast: "Meta atualizada. Suas porções foram ajustadas."
  - Manter a atual: chama `reject` e fecha.
  - Erros 404 `MACRO_TARGET_SUGGESTION_NOT_FOUND` e 409 `MACRO_TARGET_SUGGESTION_NOT_PENDING` (expirou ou já respondida): fechar a folha, invalidar `macroTarget` e mostrar toast neutro.
- SSE: em `use-notification-stream.ts`, ouvir `macro-target-suggestion-notification`. Ao chegar, `push({ type: "macro-target", message })` e invalidar `macroTarget`.
- O SSE só entrega com o app aberto. Por isso a fonte da verdade é sempre `pendingSuggestion` no GET, que a Dieta e o Hoje leem ao abrir.
- **Commit:** `feat(macro-target): show and answer evolution suggestions`

### Bloco 4 — Meta por dia de treino

- O progresso (`/me/nutrition-logs/progress`) já devolve a meta do dia quando a opção está ligada. O orçamento de calorias e os macros da Dieta e do Hoje não mudam de código.
- Linha "Dia de treino · +X kcal, só em carboidrato" (ou "Dia de descanso · −X kcal") abaixo do consumo, só com `settings.usesTrainingDayTargets`.
- **Lacuna do backend:** o progresso não diz se o dia é de treino. O backend conta o dia planejado **ou** um dia com sessão sincronizada, e o app só conhece o primeiro com certeza. Recomendo adicionar ao backend `dayType: "TRAINING" | "REST" | null` na resposta do progresso (mudança pequena, sem quebrar nada). Até lá, o app compara `target` de calorias com `trainingDay.calories`/`restDay.calories` do GET da meta para escolher o texto.
- **Commit:** `feat(diet): show training day target`

### Bloco 5 — Água: composição da meta

- A2: linha abaixo de "de X L hoje", só quando `climate > 0` ou `training > 0` ou `pregnancyOrLactation > 0`. O texto cita os motivos presentes ("calor e treino", "treino", "calor", "gestação"), com ícone `sun` quando há calor, senão `droplet`.
- A3: `BottomSheet` com as linhas de `goalBreakdown`. O calor mostra a sensação térmica arredondada. Rodapé com a atribuição **"Previsão do tempo: MET Norway (CC BY 4.0)"**, obrigatória sempre que o clima aparecer.
- O interruptor "Ajustar pelo clima" é o mesmo de U6 (bloco 9). Enquanto o bloco 9 não existir, a folha fica sem o interruptor.
- Remover do `HYDRATION_COPY.settingsSheet.targetHint` o "Calculada pelo seu peso e nível de atividade" e trocar por "Muda sozinha com o treino e o calor do dia".
- **Commit:** `feat(hydration): explain daily water goal`

### Bloco 6 — Metas mais precisas (U6/U6b)

- Rota `src/app/profile/precision.tsx` (ou dentro de `preferences`, seguindo `preference-editor`). Screen e hook próprios.
- Cada linha abre uma folha de edição com `OptionCard` ou um campo, sempre com "Não sei" (envia `null`):

  | Campo | Controle | Envio |
  | --- | --- | --- |
  | Percentual de gordura | Campo numérico 3–60 % + "Não sei" | `PATCH /profiles/me` `bodyFatPercentage` |
  | Ritmo para a meta | `OptionCard`: lento, moderado, rápido + "Não sei". Mostra kg/sem estimado (≈ 0,25/0,5/1 % do peso). Some com objetivo de manutenção. | `weightChangePace` |
  | Data para chegar na meta | Seletor de data (futura, até 2 anos) + "Sem data" | `targetDate`; 400 `INVALID_TARGET_DATE` vira erro no campo |
  | Quanto você sua | `OptionCard` (U6b) | `sweatLevel` |
  | Estilo de treino | `OptionCard` com os valores de `TrainingStyle` | `PATCH /workouts/preferences/me` `trainingStyle` |
  | Cardio por semana | Stepper em minutos (0–1500, passo de 15) | `weeklyCardioMinutes` |

- Validação com Zod em `src/schemas/precision.ts`. As faixas são as mesmas do backend: 3–60 % e 0–1500 min. A data também é checada no backend.
- Toast ao salvar, igual ao de Preferências: "Salvo. Suas metas foram recalculadas."
- **Commit:** `feat(profile): add optional data for precise targets`

### Bloco 7 — Saúde e gestação (U7)

- Rota `src/app/profile/health.tsx`. `GET` com 404 `HEALTH_PROFILE_NOT_FOUND` = formulário vazio (não é erro).
- O botão Salvar fica desabilitado sem consentimento. O app envia `hasConsented: true`; o backend devolve 400 `HEALTH_DATA_CONSENT_REQUIRED` se faltar.
- Gestante: data prevista obrigatória (até 42 semanas; erro `INVALID_PREGNANCY_DUE_DATE` no campo).
- Restrição de líquidos: campo no `unitSystem` (500 ml–5 L / fl oz equivalente; erro `FLUID_RESTRICTION_OUT_OF_RANGE`).
- "Apagar dados de saúde": `ConfirmSheet` destrutivo → `DELETE`.
- Depois de salvar ou apagar: invalidar `macroTarget`, `nutritions` e `hydrations`.
- **Commit:** `feat(profile): add health profile with consent`

### Bloco 8 — Porções automáticas no editor de dieta (D12/D13)

Este é o bloco com mais lógica de estado.

- **Rascunho:** `MealDraft.foods[].grams` passa a ser `number | null`. `null` = "calcular para mim". `buildDietInput` omite `amount` quando `grams === null`. `validate-diet-draft` deixa de exigir quantidade e `calculate-meal-draft-calories` ignora os alimentos sem quantidade até a prévia chegar.
- **D13:** ao adicionar alimento no editor, a folha abre em "Calcular para mim" (padrão). "Definir quantidade" usa as medidas caseiras do alimento (`FoodPortion`) ou gramas. O alimento com quantidade fica fixo e marcado com 🔒.
- **Prévia:** a cada mudança no rascunho (debounce de ~600 ms, `src/constants/debounce.ts`), chamar `POST /diets/portions` com o mesmo corpo do salvar, sem `name`.
  - Mostrar as quantidades sugeridas com ✦ e a `householdMeasure`.
  - Status por refeição a partir de `fit.status`: `ON_TARGET` = "Na meta" (success); `CLOSE`/`OFF_TARGET` = o primeiro item de `hints` em texto `warning`.
  - `conflictingTags` vira uma linha de aviso no alimento.
  - `suggestions` aparece só em refeições fora da meta. "+" adiciona o alimento como "calcular para mim".
  - A prévia nunca bloqueia o salvar. Se falhar ou estiver offline, salvar sem `amount` faz o backend calcular do mesmo jeito.
- Tocar numa quantidade sugerida permite fixá-la (vira quantidade definida).
- Salvar: `POST /diets` ou `PUT /diets/me/:id` com os alimentos sem `amount`. O backend grava as quantidades calculadas, que voltam na resposta.
- Textos: `hints` têm código (`MISSING_PROTEIN_SOURCE` etc.). Mapear cada código para um texto em `src/copies/screens/diet-editor.ts`, com fallback genérico.
- **Commit:** `feat(diet): calculate portions automatically in the diet editor`

### Bloco 9 — Clima: localização aproximada (nativo)

- Dependência: `expo-location` (versão do SDK 58 via `npx expo install`).
  - Plugin em `app.json` com texto de permissão em português: "Usamos sua região aproximada para ajustar a meta de água em dias quentes."
  - iOS: pedir só "durante o uso" e precisão reduzida (`NSLocationDefaultAccuracyReduced = true`).
  - Android: só `ACCESS_COARSE_LOCATION` (bloquear a fina com `blockedPermissions`).
  - Nada em segundo plano.
- Fluxo:
  - Ligar o interruptor (U6 ou A3) pede a permissão, lê a posição com a menor precisão e chama `PUT /profiles/me/location`.
  - Desligar, ou permissão revogada no sistema, chama `DELETE /profiles/me/location`.
- Atualização: ao abrir o app (foreground), no máximo uma vez a cada 24 h e só com a permissão ainda concedida. A última data fica num store (Zustand persistido, como `weight-reminder`).
  - O backend só usa localização dos últimos 7 dias; sem atualização, o clima desliga sozinho.
- `profile.locationUpdatedAt !== null` indica o interruptor ligado.
- **Commit:** `feat(hydration): adjust water goal by local weather`

### Bloco 10 — Passos: Apple Health e Health Connect (nativo)

- Dependências (confirmar versões e API com Context7 antes de instalar):
  - iOS: `@kingstinct/react-native-healthkit`, que usa `react-native-nitro-modules`, já presente no projeto. Plugin com `NSHealthShareUsageDescription` e só leitura de `stepCount`.
  - Android: `react-native-health-connect` + plugin `expo-health-connect`. Permissão só de leitura de `Steps`; exige Android 9+ e o app Health Connect instalado (senão, mostrar o link da loja).
  - Como o projeto usa CNG (`/ios` e `/android` no `.gitignore`), tudo entra por config plugin e exige novo dev client (`expo-dev-client` / EAS Build). Não roda no Expo Go.
- `src/services/step-count-service.ts` com uma interface única (`readDailySteps(from, to)`) e duas implementações por plataforma (`*.ios.ts` / `*.android.ts`). Na web, o interruptor some.
- Sincronização: ao abrir o app, no máximo a cada 6 h, enviar os últimos 14 dias (na primeira vez, 30), total por dia no fuso do aparelho, `source` `APPLE_HEALTH` ou `HEALTH_CONNECT`. Reenviar substitui, então não há risco de duplicar.
- Interruptor "Passos" em U6:
  - Ligar pede a permissão e sincroniza.
  - Desligar só para de enviar. Não existe rota para apagar passos; se for preciso, é um item de backend.
- **Commit:** `feat(profile): sync daily steps from Apple Health and Health Connect`

### Bloco 11 — Notificações e acabamento

- `use-notification-stream.ts`:
  - `StreamEvent` ganha `hydration-goal-notification` e `macro-target-suggestion-notification`.
  - Os dois fazem `push` com tipos novos em `src/stores/notifications.ts` (`water-goal`, `macro-target`), com ícones `sun`/`sparkle` como em H3b.
  - O primeiro invalida `hydrations.all()`, o segundo invalida `macroTarget`.
- Tocar na notificação "Ajuste sugerido" abre a Dieta com a folha D11 aberta (parâmetro de rota). "Dia quente" abre a Água.
- Exportação de dados (Configurações): nenhuma mudança no app. O JSON já inclui os campos novos.
- Revisar contraste no tema claro de todas as telas novas, conforme `ACESSIBILIDADE-DE-COR.md`.
- **Commit:** `feat(notifications): handle water goal and macro target events`

---

## 6. Onboarding

O backend aceita os dados opcionais no `POST /onboarding`, mas **não recomendo** adicionar passos. O onboarding tem 6 passos curtos e todos esses dados são opcionais. Em vez disso:

- Em "Plano pronto" (O8), uma linha `Settings.Row` "Deixe suas metas mais precisas" que abre U6 depois de concluir.
- O nível de precisão já aparece em D10 e U2b para quem quiser completar depois.

---

## 7. Testes e validação

- Utilitários puros com Jest, um arquivo de teste ao lado de cada um:
  - Texto do motivo da água.
  - Formatação do ritmo semanal.
  - Mapeamento de `missingData` e de `hints`.
  - `buildDietInput` com `grams: null`.
  - Escolha do texto de dia de treino/descanso.
- Fluxos com Maestro, quando o ambiente estiver disponível:
  - Aceitar e recusar sugestão (com backend de teste e uma sugestão criada).
  - Criar dieta com porções automáticas.
  - Salvar dados de saúde com e sem consentimento.
  - Passos e localização exigem aparelho ou simulador com permissão: testar manualmente no dev client.
- `pnpm lint` e `pnpm typecheck` a cada bloco.

---

## 8. Riscos e pontos de atenção

| Risco | Mitigação |
| --- | --- |
| Migrações do backend ainda não aplicadas no banco de desenvolvimento | Rodar `npx prisma migrate dev` no backend antes do bloco 1. |
| `MET_NORWAY_USER_AGENT` não configurado | O backend sobe, mas `goalBreakdown.climate` fica sempre `null`. A3 simplesmente não mostra a linha de calor. |
| Meta de água menor para muita gente | A nova base desconta a água dos alimentos (ex.: 90 kg passa de 3,15 L para 2,52 L sem treino). Vale um aviso único no app ("Sua meta de água ficou mais precisa") na primeira abertura após a atualização. |
| Health Connect ausente ou Android < 9 | Esconder o interruptor ou levar para a loja. A meta continua usando o nível de atividade. |
| Permissões negadas | Interruptor volta a desligado, com texto explicando como ativar nos Ajustes do sistema (`Linking.openSettings()`). |
| SSE só com o app aberto | A sugestão pendente vem sempre no GET da meta. Notificação local/push fica para quando houver push no backend. |
| Prévia de porções lenta em dietas grandes | Debounce, cancelar a requisição anterior (`AbortController` do Axios) e mostrar o último resultado enquanto a nova chega. |
| `dayType` ausente no progresso | Item pequeno de backend (bloco 4). Até lá, inferir pela meta. |

---

## 9. Itens de backend que este plano sugere

Nenhum bloqueia o início. São melhorias para o app ficar mais simples:

1. `dayType` na resposta de `/me/nutrition-logs/progress` (bloco 4).
2. Rota para apagar os passos enviados (`DELETE /me/step-counts`), para quem desligar a integração (bloco 10).
3. Quantidade de pesagens e de dias com registro na sugestão, se quisermos mostrar "11 pesagens em 28 dias" em D11.

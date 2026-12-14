# API_MAP — Movfit Mobile ↔ Backend

Base: `EXPO_PUBLIC_API_URL` (definido no `.env`, já com o prefixo de versão `/v1`). Todas as rotas abaixo são relativas a essa base.

- **Clients:** `src/lib/axios/public-api.ts` (sem token) e `src/lib/axios/protected-api.ts` (injeta `Authorization: Bearer <accessToken>`). Ambos usam `timeout: API_TIMEOUT_IN_MS` (30 s, em `src/constants/api.ts`).
- **Tokens:** ficam no store `useSession` (Zustand + AsyncStorage, chave `@movfit:session`). É essa a única fonte lida pelo `protectedApi`. O `AuthProvider` também grava/remove uma cópia em `@movfit:accessToken` / `@movfit:refreshToken`, mas ninguém lê essas chaves hoje.
- **Sem token:** o interceptor de request do `protectedApi` lança `ApiError("Usuário não autenticado", 401, "UNAUTHENTICATED")` antes de sair do app.
- **Refresh:** em **qualquer** 401 (não há checagem de `code`), o `protectedApi` chama `POST /auth/refresh` uma vez por requisição (`_retry`), com promise única compartilhada entre chamadas concorrentes, e repete a requisição. Sem refresh token, ou com o refresh respondendo 401 (inclusive para usuário excluído) → `clearSession()`, que dispara `localUserDataService.clearOnSessionEnd` e limpa cache, stores e lembretes. Sem conexão, timeout ou erro 5xx mantêm a sessão.
- **Erros:** o backend devolve `{ error, status, message, code }` e `toApiError` converte em `ApiError`. Sem `response`: timeout (`ECONNABORTED`/`ETIMEDOUT`) vira `504 TIMEOUT`, o resto vira `500 NETWORK_ERROR`. Corpo fora do formato esperado cai em `UNKNOWN_ERROR` com mensagem genérica. A validação de formulário é feita com zod no app; o backend não devolve erro por campo.
- **Onboarding:** rotas que exigem onboarding completo devolvem **403 `INCOMPLETE_ONBOARDING`**. O `RootStack` trata esse erro como "autenticado, porém sem onboarding" e mantém o usuário em `(onboarding)`.
- **Datas:** enviadas como `YYYY-MM-DD` no fuso do perfil (`profile.timezone`).
- **Unidades:** campos de medida são neutros (`weight`, `height`, `value`, `amount`, `weightIncrement`…) e vêm/vão no `profile.unitSystem` (`METRIC`: kg, cm, ml, g; `IMPERIAL`: lb, in, fl oz, oz). As respostas trazem `unitSystem`; macros continuam sempre em gramas (`*InGrams`). No app, `useUnitSystem()` dá o sistema e os rótulos (`UNIT_LABELS`) e os formatadores ficam em `src/utils/units/`. Rascunhos de dieta guardam gramas (cálculo por 100 g) e convertem com `toGrams`/`fromGrams` só na API e na tela; sessões e progressão locais guardam kg (`weightInKg`) e convertem na entrada e na exibição (`formatLoad`, `fromKilograms`/`toKilograms`), inclusive passos de carga extra (2,5 kg / 5 lb).

## Endpoints usados

| Método | Path | Auth | Body / Query | Resposta | Onde (hook) |
|---|---|---|---|---|---|
| POST | `/auth/signup` | — | `{ name, email, password }` | `{ accessToken, refreshToken }` | Criar conta (`AuthProvider.signup`) |
| POST | `/auth/signin` | — | `{ email, password }` | `{ accessToken, refreshToken }` | Entrar (`AuthProvider.signin`) |
| POST | `/auth/refresh` | — | `{ refreshToken }` | `{ accessToken, refreshToken }` | Interceptor do `protectedApi` |
| POST | `/auth/signout` | ✓ | `{ accessToken, refreshToken }` | 204 | Configurações → Sair da conta, Onboarding → Sair (`useSignout`) |
| POST | `/auth/forgot-password` | — | `{ email }` | 204 | Esqueci a senha, Alterar senha → "Esqueci a senha atual" (`authService.forgotPassword`) |
| POST | `/auth/reset-password` | — | `{ token, newPassword }` | 204 | Redefinir senha pelo link do e-mail (`useResetPassword`) |
| PATCH | `/auth/change-password` | ✓ | `{ currentPassword?, newPassword }` (sem `currentPassword` quando `hasPassword` é `false`) | `{ accessToken, refreshToken }`; 400 `INCORRECT_CURRENT_PASSWORD` | Perfil → Alterar senha (`useChangePassword`) |
| GET | `/onboarding/status` | ✓ | — | `{ onboardingStatus{ totalSteps, totalCompletedSteps, totalRemainingSteps, isOnboardingCompleted, statusByStep{ profile, dietPreference, workoutPreference, bodyMeasurement } } }` | Não usado pelo app |
| POST | `/onboarding/me` | ✓ | `{ profile, dietPreference, workoutPreference, measurements?[{ site, value }] }` | sem corpo | Onboarding → "Criar meu plano", no último passo de perguntas (`useCompleteOnboarding`) |
| GET | `/users/me` | ✓ | — | `{ user: { id, name, email, hasCompletedOnboarding, hasPassword, profile{ language, locale, timezone } } }` | Cabeçalhos das abas, Perfil, Progresso, Metas e preferências, Configurações (`useMe`); no `AuthProvider` (restauração e prefetch do login) e no Onboarding → "Começar a usar o Movfit" (`useFinishOnboarding`) |
| GET | `/profiles/me` | ✓ | — | `{ profile }` | Perfil, Progresso, Metas e preferências, Configurações (`useProfile`) |
| PATCH | `/profiles/me` | ✓ | `UpdateProfile` parcial | `{ profile }` | Metas e preferências → Objetivo e Corpo e rotina, Configurações → unidades, idioma e fuso (`useUpdateProfile`) |
| GET | `/diet-preferences/me` | ✓ | — | `{ dietPreference }` | Dieta, Editor de dieta, Metas e preferências (`useDietPreference`) |
| PATCH | `/diet-preferences/me` | ✓ | parcial | sem corpo | Metas e preferências → Alimentação (`useUpdateDietPreference`) |
| GET | `/workouts/preferences/me` | ✓ | — | `{ workoutPreference }` (na `dev` traz também `availableWeekDays`) | Treino, Editor de plano, Metas e preferências (`useWorkoutPreference`) |
| GET | `/diets/me/active` | ✓ | — | `{ diet }` só com os totais (`null` = sem dieta ativa; o usuário tem no máximo uma) | Dieta, Editar dieta (`useActiveDiet`) |
| GET | `/diets/me` | ✓ | `limit`, `offset` (o app busca todas as páginas) | `{ diets[], pagination }` (`DietSummary`, com `createdAt`) | Histórico de dietas (`useDiets`) |
| GET | `/diets/me/:id` | ✓ | — | `{ diet }` só com os totais | Detalhe da dieta (`useDiet`) |
| GET | `/diets/me/:id/meals` | ✓ | — | `{ meals[{ id, name, scheduledTimeInSeconds, foods[], recipes[] }] }` | Dieta, Detalhe da dieta, Editar dieta (`useDietMeals`) |
| POST | `/diets` | ✓ | `{ name?, meals[{ name, scheduledTimeInSeconds, foods[{ foodId, amount }], recipes?[{ recipeId } \| { name, description?, coverImageUrl?, category?, ingredientFoods[] }] }] }` | `{ diet }` | Nova dieta (`useCreateDiet`) |
| PATCH | `/diets/me/:id` | ✓ | `name` e/ou `meals` (mesmo formato do `POST /diets`); `meals`, quando enviado, substitui as refeições | `{ diet }` | Editar dieta (`useUpdateDiet`) |
| PATCH | `/diets/me/:id/activate` | ✓ | — | sem corpo (204); desativa a dieta em uso na mesma transação | Detalhe da dieta → "Usar esta dieta" (`useActivateDiet`) |
| PATCH | `/diets/me/:id/deactivate` | ✓ | — | sem corpo (204); sem efeito se a dieta já estiver inativa | Dieta → Desativar (`useDeactivateDiet`) |
| GET | `/foods` | ✓ | `name?`, `limit=20`, `offset=0` | `{ foods[] }` (macros por 100 g, com `fatsPer100g`) | Adicionar alimento, busca com debounce (`useFoodSearch`) |
| GET | `/foods/barcode/:barcode` | ✓ | código de 8 a 14 dígitos | `{ food }`; 404 `FOOD_NOT_FOUND_BY_BARCODE` | Leitor de código de barras (`fetchFoodByBarcode`), ligado por `IS_BARCODE_LOOKUP_ENABLED` |
| POST | `/uploads/images` | ✓ | `{ contentType, sizeInBytes }` | URL assinada (5 min) para o `PUT` da imagem e a URL pública | Capa da receita (`imageUploadService`), ligado por `IS_IMAGE_UPLOAD_ENABLED` |
| GET | `/recipes/me` | ✓ | `isArchived?`, `limit`, `offset` (o app busca todas as páginas) | `{ unitSystem, recipes[], pagination }` | Receitas (`useRecipeList`) |
| GET | `/recipes/me/:recipeId` | ✓ | — | `{ recipe }` com ingredientes e `name` do alimento | Detalhe da receita, Editor de receita (`useRecipe`) |
| POST | `/recipes` | ✓ | `{ name, description?, coverImageUrl?, category?, ingredientFoods[{ foodId, amount }] }` | `{ recipe }` | Nova receita (`useCreateRecipe`) |
| PATCH | `/recipes/me/:recipeId` | ✓ | campos do `POST /recipes`, todos opcionais | `{ recipe }` | Editar receita (`useUpdateRecipe`) |
| PATCH | `/recipes/me/:recipeId/archive` · `/unarchive` | ✓ | — | 204 | Detalhe da receita → Arquivar (`useArchiveRecipe`) |
| DELETE | `/recipes/me/:recipeId` | ✓ | — | 204 | Detalhe da receita → Apagar (`useDeleteRecipe`) |
| POST / DELETE | `/meals/me/:mealId/recipes` e `/meals/me/:mealId/recipes/:recipeId` | ✓ | `{ recipeId }` no POST | 204 | Hooks prontos (`useAddRecipeToMeal`, `useRemoveRecipeFromMeal`), ainda sem tela |
| GET | `/nutrition-logs/me/progress` | ✓ | `date` | `{ nutritionProgress[{ key, label, unit, target, consumed, progress }] }` | Dashboard, Dieta, Preferências, Onboarding → Pronto (`useNutritionProgress`) |
| GET | `/nutrition-entries/me` | ✓ | `from`, `to` (= dia + 1) | `{ nutritionEntries[] }` | Dieta — itens das refeições do dia escolhido (`useNutritionEntries`) |
| POST | `/nutrition-entries/me` | ✓ | `{ foodId, amountConsumed, consumedAt, mealId?, dietId? }` | `{ nutritionEntry }` | Sheet de alimento (`useCreateNutritionEntry`). "Registrar tudo" do plano dispara um POST por alimento em paralelo (`useCreateNutritionEntries`) |
| GET | `/hydration-logs/me/progress` | ✓ | `date` | `{ unitSystem, targetConsumption, totalConsumed{ amount, inPercentage }, totalRemaining{ amount, inPercentage } }` | Dashboard, Hidratação, Preferências, Onboarding → Pronto (`useHydrationProgress`) |
| GET | `/hydration-logs/me` | ✓ | `from`, `to` | `{ hydrationLogs[{ …, hydrationEntries[] }] }` | Hidratação — histórico do dia + gráfico de 7 dias (`useHydrationLogs`) |
| POST | `/hydration-entries` | ✓ | `{ amount, consumedAt? }` | `{ hydrationEntry }` | Hidratação, Dashboard (otimista) (`useCreateHydrationEntry`, `useUndoHydrationEntryDeletion`) |
| DELETE | `/hydration-logs/me/:hydrationLogId/entries/:hydrationEntryId` | ✓ | — | 204 | Hidratação → remover entrada (`useDeleteHydrationEntry`) |
| POST | `/weight-logs` | ✓ | `{ weight, date }` | `{ weightLog }` | Peso → Registrar (`useRegisterWeight`) |
| GET | `/weight-logs/me/evolution` | ✓ | `from?`, `to?` | `{ weightEvolution: { summary, history[] } }` | Peso, Dashboard (`useWeightEvolution`) |
| GET | `/body-measurements/me/suggested-muscles` | ✓ | — | `{ suggestedMuscles, availableSites }` | Medidas, Onboarding → Treino (`useSuggestedMuscles`) |
| GET | `/body-measurements/logs/me/latest` | ✓ | — | `{ bodyMeasurementLog }` (404 = nenhum) | Medidas (`useLatestBodyMeasurementLog`) |
| GET | `/body-measurements/me/evolution` | ✓ | `sites` (repetido), `from?` | `{ bodyMeasurementEvolution: { totalSites, sites[{ site, totalMeasurements, summary, history[] }] } }` | Medidas — gráfico de barras agrupadas + legenda (`useBodyMeasurementsEvolution`) |
| POST | `/body-measurements/logs` | ✓ | `{ date?, measurements[{ site, value }] }` | `{ bodyMeasurementLog }` | Medidas → Nova medição (`useCreateMeasurement`). No onboarding as medidas iniciais vão junto no `POST /onboarding/me` |
| GET | `/workouts/plans/me/active` | ✓ | — | `{ workoutPlans[] }` (só os dados do plano; o app usa o primeiro) | Dashboard, Treino, Executar treino, Editar treino (`useActiveWorkoutPlan`) |
| GET | `/workouts/plans/me` | ✓ | `limit`, `offset` (o app busca todas as páginas) | `{ workoutPlans[], pagination }` (`WorkoutPlan`) | Meus planos de treino (`useWorkoutPlans`) |
| GET | `/workouts/plans/me/:workoutPlanId` | ✓ | — | `{ workoutPlan }` (`WorkoutPlan`) | Detalhe do plano (`useWorkoutPlan`) |
| GET | `/workouts/plans/me/:workoutPlanId/days` | ✓ | — | `{ workoutDays[] }` com `exercises[].sets[{ order, typeId }]` | Dashboard, Treino, Executar treino, Editar treino, Detalhe do plano (`useWorkoutPlanDays`) |
| POST | `/workouts/plans` | ✓ | `{ name, mode, workoutDays[7] }`; no `ADVANCED` cada exercício leva `sets[{ typeId }]` (o backend deriva `targetSets` das séries válidas), no `BASIC` só `targetSets`, faixa de repetições, RIR alvo, aumento de carga, `isBodyweight` e `primaryMuscle` do catálogo | `{ workoutPlan }` (só os dados do plano; os dias vêm de `GET /workouts/plans/me/:workoutPlanId/days`) | Novo treino (`useCreateWorkoutPlan`) |
| PUT | `/workouts/plans/me/:workoutPlanId` | ✓ | `{ name, mode, workoutDays[{ id, …, exercises[{ id?, …, sets[{ typeId }] \| targetSets, minReps, maxReps, targetRepsInReserve, weightIncrement }] }] }`; exercício sem `id` é criado, o que não vier é removido (arquivado se já tiver séries registradas). Trocar o `mode` exige todos os dias e substitui as séries planejadas | `{ workoutPlan }` (só os dados do plano) | Editar plano de treino (`useUpdateWorkoutPlan`) |
| PUT | `/workouts/plans/me/:workoutPlanId/activation` | ✓ | — | sem corpo (204); desativa o plano em uso na mesma transação | Detalhe do plano → "Usar este plano" (`useActivateWorkoutPlan`) |
| GET | `/workouts/plans/me/:workoutPlanId/streak` | ✓ | query `from?`, `to?` (`yyyy-MM-dd`; padrão: últimos 7 dias até hoje; máx. 366 dias). Exige fuso no perfil | `{ streak }` com `currentStreakInDays`, `bestStreakInDays`, `completedDaysCount`, `missedDaysCount`, `consistencyPercentage` (`null` sem dias esperados) e `days[{ date, weekDay, status }]` (`COMPLETED`, `MISSED`, `PENDING`, `REST`); só conta sessões concluídas do plano | Sequência de treinos (`useWorkoutPlanStreak`), ligada em `useWorkoutStreak` pela flag `IS_WORKOUT_STREAK_API_ENABLED` |
| GET | `/workouts/set-types` | ✓ | — | `{ workoutSetTypes[{ id, key, name, isWorkingSet, isCustom }] }` | Seletor de tipo de série — sistema por `key`, personalizados por `id` (`useWorkoutSetTypes`) |
| POST | `/workouts/set-types` | ✓ | `{ name, isWorkingSet? }` | `{ workoutSetType }` (409 se o nome já existir) | Seletor → Criar tipo personalizado (`useCreateWorkoutSetType`) |
| DELETE | `/workouts/set-types/:id` | ✓ | — | 204; séries planejadas voltam para "Válida" | Seletor → Remover tipo personalizado (`useDeleteWorkoutSetType`) |
| GET | `/workouts/me/rejected-exercises` | ✓ | — | `{ rejectedExercises[{ exerciseId, name, createdAt }] }` | Plano gerado, sugestões do dia e Preferências → Treino (`useRejectedExercises`) |
| PUT | `/workouts/me/rejected-exercises/:exerciseId` | ✓ | `{ name }` | `{ rejectedExercise }` (idempotente) | Sugestões do dia → Rejeitar sugestão (`useRejectExercise`) |
| DELETE | `/workouts/me/rejected-exercises/:exerciseId` | ✓ | — | 204 (idempotente) | Preferências → Treino → Voltar a sugerir (`useRestoreExercise`) |

### Endpoints integrados nesta etapa

| Método | Path | Corpo / Query | Resposta | Onde |
|---|---|---|---|---|
| POST | `/workouts/sessions` | `{ clientId, workoutDayId, startedAt, completedAt, totalRestedTimeInSeconds, exercises[{ workoutExerciseId, sets[{ typeId, isPlanned, reps, weight, repsInReserve, notes, completedAt }] }] }`; `weight` no sistema de unidades do perfil e `clientId` = id local da sessão (reenvio não duplica) | `{ unitSystem, workoutSession }` | `services/workout-session-service.ts` (`saveCompletedSession`, `syncPending`) |
| GET | `/workouts/sessions/me` | `from?`, `to?` (padrão: últimos 90 dias) | `{ unitSystem, workoutSessions[] }` | `workoutSessionService.pullHistory`, mesclado ao histórico local em `useWorkoutSessionSync` |
| POST | `/auth/social` | `{ provider, identityToken, name? }` | `{ accessToken, refreshToken }` | `useSocialSignIn` (`IS_SOCIAL_AUTH_ENABLED = true`; precisa dos client IDs no `.env`) |
| PATCH | `/workouts/preferences/me` | `{ experienceLevel?, sessionsDuration?, availableWeekDays?, emphasizedMuscles? }` | `{ workoutPreference }` | `useUpdateWorkoutPreference` (`IS_WORKOUT_PREFERENCE_UPDATE_ENABLED = true`) |
| GET | `/users/me/export` | — | JSON `{ formatVersion: 2, exportedAt, data }` | Configurações → Exportar meus dados (salvo em arquivo e aberto no compartilhamento do sistema) |
| DELETE | `/users/me` | — | 204 | Configurações → Excluir conta; em seguida limpa sessão, cache e dados locais do usuário |

As sessões concluídas entram primeiro no histórico local (`movfit:workout-sessions`) e são enviadas em seguida. As que falham por rede ficam pendentes e são reenviadas ao abrir o app, ao voltar a conexão e antes do logout; as recusadas pelo servidor (4xx, exceto 401 e 429) não são reenviadas. A sequência (`IS_WORKOUT_STREAK_API_ENABLED = true`) vem do `/streak`, com o cálculo local como fallback.

### Metas mais precisas

| Método | Path | Corpo / Query | Resposta | Onde |
|---|---|---|---|---|
| GET | `/macro-targets/me` | — | `{ unitSystem, macroTarget (+ trainingDay/restDay), calculation, confidence, settings, pendingSuggestion }` | Sua meta (`useMacroTarget`), orçamento e sugestão na Dieta |
| PATCH | `/macro-targets/me/settings` | `{ allowsEvolutionSuggestions?, usesTrainingDayTargets? }` | mesmo corpo do GET | Sua meta → "Deixe o app cuidar" (`useUpdateMacroTargetSettings`, otimista) |
| POST | `/macro-targets/me/suggestions/:id/accept` | — | mesmo corpo do GET; recalcula as porções das dietas | Folha de sugestão (`useAcceptMacroTargetSuggestion`) |
| POST | `/macro-targets/me/suggestions/:id/reject` | — | 204 | Folha de sugestão → "Manter como está" |
| GET/PUT/DELETE | `/health-profiles/me` | `{ hasConsented: true, reproductiveStatus, pregnancyDueDate?, hasDiabetes, hasKidneyDisease, fluidRestriction? }` | `{ unitSystem, healthProfile }`; 404 vira `null` | Saúde e gestação (`useHealthProfile`, `useUpsertHealthProfile`, `useDeleteHealthProfile`) |
| PUT/DELETE | `/step-counts/me` | `{ days[{ date, steps, source }] }` | 204 | Passos do celular: envio ao abrir o app (no máx. a cada 6 h; 30 dias na primeira vez, 14 depois); desligar apaga tudo |
| PUT/DELETE | `/profiles/me/location` | `{ latitude, longitude }` | 204 | Ajustar pelo clima: localização aproximada ao abrir o app (no máx. 1x/dia); sem permissão, apaga |
| POST | `/diets/me/portions` | corpo de `POST /diets` sem `name`, `amount` opcional | `{ dietPortions: { dailyTarget, totals, fit, meals[{ fit, hints, foods[{ amount, householdMeasure, isLocked, conflictingTags }], suggestions[] }] } }` | Editor de dieta: prévia com debounce de 600 ms (`useDietPortionsPreview`) |
| GET | `/nutrition-logs/me/progress` | — | `{ nutritionProgress, dayType }` | `nutritionService.getProgress` (`dayType` mostra "Dia de treino/descanso" no orçamento) |

`POST /diets` e `PATCH /diets/me/:id` recebem alimentos sem `amount` (marcados como "Calcular para mim"); o backend calcula as quantidades ao salvar. O stream de notificações já trata `hydration-goal-notification` e `macro-target-suggestion-notification` (invalida água e meta), mas segue desligado pela flag abaixo.

### Disponível no backend, sem uso no app

`GET /hydration-entries/me`, `GET /hydration-logs/me/:date`, `PATCH /hydration-logs/me/:hydrationLogId/entries/:hydrationEntryId`, `DELETE /diets/me/:dietId`, `POST /diet-preferences`, `POST /workouts/preferences`, `POST /profiles` e `GET /workouts/sessions/me/:workoutSessionId`.

O backend não tem mais `GET /notification/stream`; a flag `IS_NOTIFICATION_STREAM_ENABLED` deve continuar `false`.

## Limites e regras do contrato

- **Intervalos:** `nutrition-entries`, hidratação e evoluções aceitam no máximo 366 dias (400 `INVALID_DATE_RANGE` ou `INVALID_HYDRATION_RANGE`). Sem `from`, as evoluções de peso e medidas devolvem só os últimos 365 dias.
- **Datas futuras:** peso e medidas devolvem 400 `LOG_DATE_IN_FUTURE`; água aceita `consumedAt` até 5 min à frente e de 1 a 5.000 ml (`INVALID_HYDRATION_ENTRY`).
- **Perfil:** peso 20–500 kg, altura 50–280 cm, idade 10–120, `language` em `pt`/`en`/`es`, `locale` como `pt-BR`.
- **Dieta:** até 12 refeições, 30 alimentos e 10 receitas por refeição; nomes repetidos devolvem 409 `DUPLICATED_MEAL_NAME`.
- **Rate limit:** 429 `RATE_LIMIT_EXCEEDED`, inclusive por IP antes da autenticação.
- **Tokens:** refresh token usado como access (ou o contrário) devolve 401 `INVALID_JWT`.
- **Login social:** com um e-mail já cadastrado por senha, vincula o provedor e apaga a senha; as outras sessões são revogadas.
- **Prévia de porções:** a resposta traz `unrecognizedLabels` (restrições não reconhecidas), exibido como aviso no editor de dieta.

## TODO(api) — sem endpoint no backend

Implementados com mock tipado (`src/api/mocks/`) ou armazenamento local, sempre marcados com `TODO` no código:

| Funcionalidade | Como está no app | Onde |
|---|---|---|
| Progressão de carga e repetições (não há endpoint de progressão) | Calculada no app a partir do histórico (local + sessões importadas do backend), com progressão dupla: exercício com carga soma reps até `maxReps` e sobe o `weightIncrement` (convertido para kg na sessão); peso corporal soma reps e depois sugere variação mais difícil ou carga extra; duas sessões abaixo de `minReps` geram deload | `utils/workouts/progression`, `api/mocks/progression.ts` |
| Variações de exercícios de peso corporal (mais fácil / mais difícil) | Mock por nome do exercício | `api/mocks/bodyweight-variations.ts` |
| Catálogo de exercícios (não há `/exercises` no backend; o exercício do plano é texto livre) | Catálogo local em `api/mocks/exercises.ts` | `utils/exercises/search-exercises-mock.ts`, Novo treino |
| Assinatura, planos e checkout | Planos mockados; botões mostram "em breve" | `services/settings-service.ts`, `hooks/useSubscriptionPlans.tsx` |
| Preferências de notificação | Salvas localmente (`movfit:preferences`) | `stores/preferences.ts` |
| Lista de notificações / marcar como lida | Guardadas localmente (`@movfit:notifications`), alimentadas pelas notificações locais do Notifee; o stream SSE está desligado | `stores/notifications.ts`, `utils/notifications/` |
| Lembrete de pesagem | Notificações locais a cada 2 semanas às 07:00 no dia escolhido: as próximas 6 ocorrências são agendadas com Notifee (`TriggerType.TIMESTAMP`, sem repetição) e refeitas a cada abertura do app. A âncora do ciclo fica em `startsOn` | `services/weight-reminder-service.ts`, `hooks/use-weight-reminder-sync.ts`, `stores/weight-reminder.ts` |
| Notificações do descanso entre séries | Locais (Notifee): contagem regressiva fixa no Android e aviso "Descanso concluído" com ações "Ir para a próxima série" e "+30s", agendados só com o app em segundo plano | `utils/notifications/rest-timer`, `hooks/use-rest-timer-notifications.ts` |
| Registro de push token | Não implementado | — |
| Atualizar nome / e-mail | Somente leitura | Configurações |
| DELETE de registro de peso | Não implementado | — |
| Excluir ou editar entrada de alimento (não há DELETE/PATCH em `/nutrition-entries/me`) | Não implementado; entradas só podem ser adicionadas | Dieta |
| Alimentos recentes / favoritos | Recentes salvos no aparelho, últimos 8 com a última quantidade (`movfit:recent-foods`) | `stores/recent-foods.ts`, Sheet de alimento |
| Tipos de refeição personalizados e ordem das refeições | Locais (`movfit:custom-meal-types`, `movfit:meal-layout`) | `stores/custom-meal-types.ts`, `stores/meal-layout.ts` |
| Geração automática de plano de treino / dieta (`AUTO`) | Sugestão montada no app a partir das preferências e salva via `POST /workouts/plans` | `constants/workout-templates.ts`, Novo treino |
| Faixa de repetições do plano (`minReps`/`maxReps` obrigatórios no `POST /workouts/plans`) | O plano pede só séries e descanso; o app envia uma faixa padrão pelo nível de experiência (`DEFAULT_REPS_RANGE_BY_EXPERIENCE`). As repetições reais são registradas por série na sessão | `constants/workout-templates.ts`, Novo treino |
| `isActive`/`createdAt` no `WorkoutPlanPresenter` | A lista de treinos funciona; a data de criação só aparece quando o campo vier | `types/workout.ts` |

## Observações do backend

- `GET /users/me` exige onboarding completo e responde **403 `{ error: "FORBIDDEN", code: "INCOMPLETE_ONBOARDING", message: "Onboarding incompleto." }`** antes disso. O `AuthProvider` inicia a sessão só com os tokens e deixa o `RootStack` resolver o destino; o `/users/me` feito no login é apenas um prefetch de cache.
- A primeira requisição a `/auth/*` pode passar de 10 s com o servidor frio (hash de senha + conexão do Prisma). Por isso o timeout dos clients é de 30 s — abaixo disso o cadastro criava a conta no servidor e o app abortava antes da resposta.
- A meta de água fica gravada no `HydrationLog` de cada dia. Desde 2026-11-02 o `HydrationLogService` recalcula a meta do dia atual (e de datas futuras) a cada leitura e atualiza se mudou; dias passados mantêm a meta original.
- Registrar duas medidas do mesmo músculo no mesmo dia retorna 500 (constraint única); o app só exibe a `message` devolvida pela API.
- As metas de macros são calculadas uma vez e ficam em cache no backend; mudar o perfil pode não refletir imediatamente.
- O servidor faz `listen(PORT)` sem host: para testar em celular físico, ele precisa escutar em `0.0.0.0`.

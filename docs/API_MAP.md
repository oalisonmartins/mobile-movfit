# API_MAP — Movfit Mobile ↔ Backend

Base: `EXPO_PUBLIC_API_URL` (definido no `.env`). Todas as rotas abaixo são relativas a essa base.

- **Clients:** `src/lib/axios/public-api.ts` (sem token) e `src/lib/axios/protected-api.ts` (injeta `Authorization: Bearer <accessToken>`). Ambos usam `timeout: API_TIMEOUT_IN_MS` (30 s, em `src/constants/api.ts`).
- **Tokens:** ficam no store `useSession` (Zustand + AsyncStorage, chave `@movfit:session`). É essa a única fonte lida pelo `protectedApi`. O `AuthProvider` também grava/remove uma cópia em `@movfit:accessToken` / `@movfit:refreshToken`, mas ninguém lê essas chaves hoje.
- **Sem token:** o interceptor de request do `protectedApi` lança `ApiError("Usuário não autenticado", 401, "UNAUTHENTICATED")` antes de sair do app.
- **Refresh:** em **qualquer** 401 (não há checagem de `code`), o `protectedApi` chama `POST /auth/refresh` uma vez por requisição (`_retry`), com promise única compartilhada entre chamadas concorrentes, e repete a requisição. Sem refresh token ou com refresh falhando → `clearSession()`.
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
| POST | `/auth/signout` | ✓ | `{ refreshToken }` | 204 | Sheet "Mais" → Sair, Onboarding → Sair (`AuthProvider.signout`) |
| GET | `/onboarding/status` | ✓ | — | `{ totalSteps, totalCompletedSteps, totalRemainingSteps, isOnboardingCompleted, statusByStep{ profile, dietPreference, workoutPreference, bodyMeasurement } }` | Guard do `RootStack` (`useOnboardingStatus`) |
| POST | `/onboarding` | ✓ | `{ profile, dietPreference, workoutPreference, bodyMeasurement? }` | sem corpo | Onboarding → "Criar meu plano", no último passo de perguntas (`useCompleteOnboarding`) |
| GET | `/users/me` | ✓ | — | `{ user: { id, name, email, hasCompletedOnboarding, profile{ language, locale, timezone } } }` | Topbar, Dashboard, Medidas, Peso, Preferências, Configurações (`useMe`); no `AuthProvider` (restauração e prefetch do login) e no Onboarding → "Começar a usar o Movfit" (`useFinishOnboarding`) |
| GET | `/profiles/me` | ✓ | — | `{ profile }` | Medidas, Peso, Preferências, Configurações (`useProfile`) |
| PATCH | `/profiles/me` | ✓ | `UpdateProfile` parcial | `{ profile }` | Preferências, Configurações (`useUpdateProfile`, `useSavePreferences`) |
| GET | `/diet-preferences/me` | ✓ | — | `{ dietPreference }` | Dieta, Nova dieta, Editar dieta, Preferências (`useDietPreference`) |
| PATCH | `/diet-preferences/me` | ✓ | parcial | sem corpo | Preferências (`useSavePreferences`) |
| GET | `/workouts/preferences/me` | ✓ | — | `{ workoutPreference }` | Treino, Novo treino, Editar treino, Preferências (`useWorkoutPreference`) |
| GET | `/diets/me/active` | ✓ | — | `{ diets[] }` só com os totais (lista vazia = sem dieta ativa) | Dieta, Editar dieta (`useActiveDiet`) |
| GET | `/diets/me` | ✓ | — | `{ diets[] }` (`DietSummary`, com `createdAt`) | Histórico de dietas (`useDiets`) |
| GET | `/diets/me/:id` | ✓ | — | `{ diet }` só com os totais | Detalhe da dieta (`useDiet`) |
| GET | `/diets/me/:id/meals` | ✓ | — | `{ meals[{ id, name, scheduledTimeInSeconds, foods[], recipes[] }] }` | Dieta, Detalhe da dieta, Editar dieta (`useDietMeals`) |
| POST | `/diets` | ✓ | `{ name?, meals[{ name, scheduledTimeInSeconds, foods[{ foodId, amount }], recipes?[{ recipeId } \| { name, description?, coverImageUrl?, category?, ingredientFoods[] }] }] }` | `{ diet }` | Nova dieta (`useCreateDiet`) |
| PUT | `/diets/me/:id` | ✓ | mesmo corpo do `POST /diets` (substitui as refeições) | `{ diet }` | Editar dieta (`useUpdateDiet`) |
| PATCH | `/diets/me/:id/activate` | ✓ | — | sem corpo (204) | Detalhe da dieta → "Usar esta dieta" (`useActivateDiet`) |
| PATCH | `/diets/me/active` | ✓ | — | sem corpo (204) | Dieta → Desativar (`useDeactivateDiet`) |
| GET | `/foods` | ✓ | `name?`, `limit=20`, `offset=0` | `{ foods[] }` (macros por 100 g, com `fatsPer100g`) | Adicionar alimento, busca com debounce (`useFoodSearch`) |
| GET | `/foods/barcode/:barcode` | ✓ | código de 8 a 14 dígitos | `{ food }`; 404 `FOOD_NOT_FOUND_BY_BARCODE` | Leitor de código de barras (`fetchFoodByBarcode`) |
| GET | `/me/nutrition-logs/progress` | ✓ | `date` | `{ nutritionProgress[{ key, label, unit, target, consumed, progress }] }` | Dashboard, Dieta, Preferências, Onboarding → Pronto (`useNutritionProgress`) |
| GET | `/nutrition-entries/me` | ✓ | `from`, `to` (= dia + 1) | `{ nutritionEntries[] }` | Dieta — itens das refeições do dia escolhido (`useNutritionEntries`) |
| POST | `/nutrition-entries/me` | ✓ | `{ foodId, amountConsumed, consumedAt, mealId?, dietId? }` | `{ nutritionEntry }` | Sheet de alimento (`useCreateNutritionEntry`). "Registrar tudo" do plano dispara um POST por alimento em paralelo (`useCreateNutritionEntries`) |
| GET | `/hydration-logs/me/progress` | ✓ | `date` | `{ unitSystem, targetConsumption, totalConsumed{ amount, inPercentage }, totalRemaining{ amount, inPercentage } }` | Dashboard, Hidratação, Preferências, Onboarding → Pronto (`useHydrationProgress`) |
| GET | `/hydration-logs/me` | ✓ | `from`, `to` | `{ hydrationLogs[{ …, hydrationEntries[] }] }` | Hidratação — histórico do dia + gráfico de 7 dias (`useHydrationLogs`) |
| POST | `/hydration-entries/me` | ✓ | `{ amount }` | `{ hydrationEntry }` | Hidratação, Dashboard (otimista) (`useCreateHydrationEntry`, `useUndoHydrationEntryDeletion`) |
| DELETE | `/hydration-entries/me` | ✓ | `hydrationEntryId`, `hydrationLogId` (query) | 204 | Hidratação → remover entrada (`useDeleteHydrationEntry`) |
| POST | `/weight-log` | ✓ | `{ weight, date }` | `{ weightLog }` | Peso → Registrar (`useRegisterWeight`) |
| GET | `/weight-logs/me/evolution` | ✓ | `from?`, `to?` | `{ weightEvolution: { summary, history[] } }` | Peso, Dashboard (`useWeightEvolution`) |
| GET | `/body-measurements/me/suggested-muscles` | ✓ | — | `{ suggestedMuscles, availableSites }` | Medidas, Onboarding → Treino (`useSuggestedMuscles`) |
| GET | `/body-measurements/logs/me/latest` | ✓ | — | `{ bodyMeasurementLog }` (404 = nenhum) | Medidas (`useLatestBodyMeasurementLog`) |
| GET | `/body-measurements/me/evolution` | ✓ | `sites` (repetido), `from?` | `{ bodyMeasurementEvolution: { totalSites, sites[{ site, totalMeasurements, summary, history[] }] } }` | Medidas — gráfico de barras agrupadas + legenda (`useBodyMeasurementsEvolution`) |
| POST | `/body-measurements/logs` | ✓ | `{ date?, measurements[{ site, value }] }` | `{ bodyMeasurementLog }` | Medidas → Nova medição (`useCreateMeasurement`). No onboarding as medidas iniciais vão junto no `POST /onboarding` |
| GET | `/workouts/plans/me/active` | ✓ | — | `{ workoutPlans[] }` (só os dados do plano; o app usa o primeiro) | Dashboard, Treino, Executar treino, Editar treino (`useActiveWorkoutPlan`) |
| GET | `/workouts/plans/me` | ✓ | — | `{ workoutPlans[] }` (`WorkoutPlan`) | Meus planos de treino (`useWorkoutPlans`) |
| GET | `/workouts/plans/me/:workoutPlanId` | ✓ | — | `{ workoutPlan }` (`WorkoutPlan`) | Detalhe do plano (`useWorkoutPlan`) |
| GET | `/workouts/plans/me/:workoutPlanId/days` | ✓ | — | `{ workoutDays[] }` com `exercises[].sets[{ order, typeId }]` | Dashboard, Treino, Executar treino, Editar treino, Detalhe do plano (`useWorkoutPlanDays`) |
| POST | `/workouts/plans` | ✓ | `{ name, mode, workoutDays[7] }`; no `ADVANCED` cada exercício leva `sets[{ typeId }]` (o backend deriva `targetSets` das séries válidas), no `BASIC` só `targetSets`, faixa de repetições, RIR alvo, aumento de carga, `isBodyweight` e `primaryMuscle` do catálogo | `{ workoutPlan }` (só os dados do plano; os dias vêm de `GET /workouts/plans/me/:workoutPlanId/days`) | Novo treino (`useCreateWorkoutPlan`) |
| PUT | `/workouts/plans/me/:workoutPlanId` | ✓ | `{ name, mode, workoutDays[{ id, …, exercises[{ id?, …, sets[{ typeId }] \| targetSets, minReps, maxReps, targetRepsInReserve, weightIncrement }] }] }`; exercício sem `id` é criado, o que não vier é removido (arquivado se já tiver séries registradas). Trocar o `mode` exige todos os dias e substitui as séries planejadas | `{ workoutPlan }` (só os dados do plano) | Editar plano de treino (`useUpdateWorkoutPlan`) |
| PATCH | `/workouts/plans/me/:workoutPlanId/activate` | ✓ | — | sem corpo (204); desativa o plano em uso na mesma transação | Detalhe do plano → "Usar este plano" (`useActivateWorkoutPlan`) |
| GET | `/workouts/plans/me/:workoutPlanId/streak` | ✓ | query `from?`, `to?` (`yyyy-MM-dd`; padrão: últimos 7 dias até hoje; máx. 366 dias). Exige fuso no perfil | `{ streak }` com `currentStreakInDays`, `bestStreakInDays`, `completedDaysCount`, `missedDaysCount`, `consistencyPercentage` (`null` sem dias esperados) e `days[{ date, weekDay, status }]` (`COMPLETED`, `MISSED`, `PENDING`, `REST`); só conta sessões concluídas do plano | Sequência de treinos (`useWorkoutPlanStreak`), ligada em `useWorkoutStreak` pela flag `IS_WORKOUT_STREAK_API_ENABLED` |
| GET | `/workouts/set-types` | ✓ | — | `{ workoutSetTypes[{ id, key, name, isWorkingSet, isCustom }] }` | Seletor de tipo de série — sistema por `key`, personalizados por `id` (`useWorkoutSetTypes`) |
| POST | `/workouts/set-types` | ✓ | `{ name, isWorkingSet? }` | `{ workoutSetType }` (409 se o nome já existir) | Seletor → Criar tipo personalizado (`useCreateWorkoutSetType`) |
| DELETE | `/workouts/set-types/:id` | ✓ | — | 204; séries planejadas voltam para "Válida" | Seletor → Remover tipo personalizado (`useDeleteWorkoutSetType`) |

### Endpoints já escritos no app, mas ainda atrás de mock

Estão implementados com a chamada real pronta e uma flag que decide entre mock e rede. Trocar a flag para `false` quando o endpoint existir.

| Método | Path | Query | Resposta | Flag | Hook |
|---|---|---|---|---|---|
| GET | `/exercises` | `name?`, `muscle?`, `limit`, `offset` | `{ exercises[] }` | `USE_EXERCISE_MOCKS` (`src/constants/exercises.ts`) | `useExerciseSearch` |
| GET | `/workout-exercises/:id/progression` | — | `{ progression: { action, title, description, target{ weightInKg, reps }, variationName } }` | `USE_PROGRESSION_MOCKS` (`src/constants/progression.ts`) | `useExerciseProgression` |
| GET (SSE) | `/notification/stream` | — | evento `weight-log-notification` | `IS_NOTIFICATION_STREAM_ENABLED` (`src/constants/features.ts`, hoje `false`) | `useNotificationStream` |

## TODO(api) — sem endpoint no backend

Implementados com mock tipado (`src/api/mocks/`) ou armazenamento local, sempre marcados com `TODO` no código:

| Funcionalidade | Como está no app | Onde |
|---|---|---|
| Sessões de treino (`WorkoutSession` / `WorkoutSet` existem só no schema) | Sessão em andamento e histórico salvos no aparelho (AsyncStorage: `movfit:workout-session` e `movfit:workout-sessions`) com o mesmo formato do schema: séries com tipo, reps, carga, RIR e observação. Detalhe de cada sessão em `workout/session/[id]` | `stores/workout.ts`, `types/workout-session.ts`, `components/screens/workout/Session`, `components/screens/workout/SessionReport` |
| Sequência (streak) de treinos | Calculada a partir do histórico local enquanto `IS_WORKOUT_STREAK_API_ENABLED` for `false`; o endpoint `/streak` já está integrado, mas depende das sessões estarem no backend | `hooks/use-workout-streak.ts`, `utils/workouts/get-workout-streak.ts`, `components/screens/StreakCard.tsx` |
| Progressão de carga e repetições | Calculada no app a partir do histórico local, com progressão dupla: exercício com carga soma reps até `maxReps` e sobe o `weightIncrement` (convertido para kg na sessão); peso corporal soma reps e depois sugere variação mais difícil ou carga extra; duas sessões abaixo de `minReps` geram deload | `utils/workouts/progression`, `api/mocks/progression.ts` |
| Variações de exercícios de peso corporal (mais fácil / mais difícil) | Mock por nome do exercício | `api/mocks/bodyweight-variations.ts` |
| Catálogo de exercícios | Mock em `api/mocks/exercises.ts` | `utils/exercises/search-exercises-mock.ts`, Novo treino |
| Assinatura, planos e checkout | Planos mockados; botões mostram "em breve" | `hooks/queries/subscription/use-subscription.ts`, `app/(tabs)/subscription.tsx` |
| Esqueci a senha | Mock (sem envio) | `hooks/mutations/auth/use-forgot-password.ts` |
| Troca de senha | Mock | `hooks/mutations/auth/use-change-password.ts`, Configurações |
| Excluir conta | Mock + `clearSession()` | `hooks/mutations/auth/use-delete-account.ts` |
| Exportar dados | Mock | `hooks/mutations/settings/use-export-data.ts` |
| Preferências de notificação | Salvas localmente (`movfit:preferences`) | `stores/preferences.ts` |
| Lista de notificações / marcar como lida | Guardadas localmente (`@movfit:notifications`), alimentadas pelas notificações locais do Notifee; o stream SSE está desligado | `stores/notifications.ts`, `utils/notifications/` |
| Lembrete de pesagem | Notificação local semanal agendada com Notifee (`TriggerType.TIMESTAMP` + `RepeatFrequency.WEEKLY`) | `utils/notifications/sync-weight-reminders.ts`, `hooks/use-weight-reminder-sync.ts`, `stores/weight-reminder.ts` |
| Notificações do descanso entre séries | Locais (Notifee): contagem regressiva fixa no Android e aviso "Descanso concluído" com ações "Ir para a próxima série" e "+30s", agendados só com o app em segundo plano | `utils/notifications/rest-timer`, `hooks/use-rest-timer-notifications.ts` |
| Registro de push token | Não implementado | — |
| Atualizar preferência de treino (não há PATCH) | Preferências mostra só o resumo | Preferências |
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

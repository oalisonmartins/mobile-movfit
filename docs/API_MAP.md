# API_MAP — Movfit Mobile ↔ Backend

Base: `EXPO_PUBLIC_API_URL` (ex.: `http://<IP>:4949/v1`). Todas as rotas abaixo são relativas a `/v1`.

- **Auth:** `Authorization: Bearer <accessToken>`. Tokens (access 15 min + refresh 30 d) ficam no `expo-secure-store` (`src/api/client.ts`).
- **Refresh:** no 401 `EXPIRED_JSON_WEB_TOKEN`, o client chama `POST /auth/refresh` uma vez (fila única para requisições concorrentes) e repete a requisição. Qualquer outro 401 → logout → `/(auth)/welcome`.
- **Erros:** `{ error, status, message, code }`. O backend não devolve erros por campo (validação é feita com zod no app); a `message` aparece em toast. 5xx viram "Erro inesperado no servidor".
- **Onboarding:** rotas sem `SkipOnb` retornam 403 `INCOMPLETE_ONBOARDING` até o onboarding terminar → o app invalida `/onboarding/status` e o guard volta para `(onboarding)`.
- **Datas:** enviadas como `YYYY-MM-DD` no fuso do perfil (`profile.timezone`).

## Endpoints usados

| Método | Path | Auth | Body / Query | Resposta | Tela (hook) |
|---|---|---|---|---|---|
| POST | `/auth/signin` | — | `{ email, password }` | `{ accessToken, refreshToken }` | Entrar (`useSignin`) |
| POST | `/auth/signup` | — | `{ name, email, password }` | `{ accessToken, refreshToken }` | Criar conta (`useSignup`) |
| POST | `/auth/refresh` | — | `{ refreshToken }` | `{ accessToken, refreshToken }` | interceptor do client |
| POST | `/auth/signout` | ✓ | `{ accessToken, refreshToken }` | 204 | Sheet "Mais" → Sair, Onboarding → Sair |
| GET | `/onboarding/status` | ✓ | — | `{ isOnboardingCompleted, statusByStep… }` | Guard do layout raiz |
| POST | `/onboarding` | ✓ | `{ profile, dietPreference, workoutPreference, bodyMeasurement? }` | 201 | Onboarding → Treino ("Criar meu plano") |
| GET | `/users/me` | ✓ | — | `{ user: { name, email, profile, dietPreference, workoutPreference } }` | Topbar, Dashboard, Preferências, Configurações (`useMe`) |
| PATCH | `/me/profile` | ✓ | `UpdateProfile` parcial | `{ profile }` | Preferências, Configurações |
| GET | `/me/diet-preference` | ✓ | — | `{ dietPreference }` | Dieta, Nova dieta |
| PATCH | `/me/diet-preference` | ✓ | parcial | `{ dietPreference }` | Preferências; Nova dieta (força `generationType: MANUAL`) |
| GET | `/me/workout-preference` | ✓ | — | `{ workoutPreference }` | Treino, Novo treino |
| GET | `/me/diets/active` | ✓ | — | `{ diet + meals[] }` (404 = sem dieta) | Dashboard, Dieta |
| POST | `/diets` | ✓ | `{ name?, goal, meals[{ name, scheduledTimeInSeconds, foods[{ foodId, amountInGrams }] }] }` | `{ diet }` | Nova dieta |
| PATCH | `/me/diets` | ✓ | — | `{ dietId }` | Dieta → Desativar |
| GET | `/foods` | ✓ | `name?, limit, offset` | `{ foods[] }` | Sheet de alimento (busca com debounce) |
| GET | `/me/nutrition-logs/progress` | ✓ | `date` | `{ nutritionProgress[{ key, target, consumed, progress }] }` | Dashboard, Dieta, Onboarding → Pronto (`useNutritionProgress`) |
| GET | `/me/nutrition-entries` | ✓ | `from`, `to` (= dia + 1) | `{ nutritionEntries[] }` | Dieta (itens das refeições, do dia escolhido nos últimos 7 dias) |
| POST | `/me/nutrition-entries` | ✓ | `{ foodId, amountConsumedInGrams, consumedAt, mealId?, dietId? }` | 201 | Sheet de alimento; "Registrar tudo" do plano envia um POST por alimento. Em dia anterior, `consumedAt` = dia escolhido no horário da refeição |
| GET | `/me/hydration-log/progress` | ✓ | `date?` | `{ hydrationLog: { targetConsumptionInMl, totalConsumed… } }` | Dashboard, Hidratação, Onboarding → Pronto |
| GET | `/me/hydration-logs/recent` | ✓ | `from`, `to` | `{ hydrationLogs[{ …, hydrationEntries[] }] }` | Hidratação (histórico do dia + 7 dias), Dashboard (sparkline) |
| POST | `/me/hydration-entries` | ✓ | `{ amountInMl }` | `{ hydrationEntry }` | Hidratação, Dashboard (otimista) |
| PATCH | `/me/hydration-entries/:logId/:entryId` | ✓ | `{ amountInMl }` | 200 | Hidratação → remover (`amountInMl: 0`) / desfazer |
| POST | `/weight-log` | ✓ | `{ weightInKg, date }` | `{ weightLog }` | Peso → Registrar |
| GET | `/me/weight-logs/evolution` | ✓ | `from?, to?` | `{ weightEvolution: { summary, history[] } }` | Peso, Dashboard |
| GET | `/me/body-measurements/suggested-muscles` | ✓ | — | `{ suggestedMuscles, availableMuscles }` | Onboarding → Treino (medidas iniciais), Medidas |
| GET | `/me/body-measurement-logs/latest` | ✓ | — | `{ bodyMeasurementLog }` (404 = nenhum) | Medidas |
| GET | `/me/body-measurements/evolution` | ✓ | `muscles` (repetido), `from?` | `{ bodyMeasurementEvolution: { muscles[] } }` | Medidas (LineChart + resumo) |
| POST | `/body-measurement-logs` | ✓ | `{ date, measurements[{ muscle, valueInCm }] }` | `{ bodyMeasurementLog }` | Medidas → Nova medição |
| GET | `/workout-plans/active` | ✓ | — | `{ workoutPlan \| null }` | Dashboard, Treino, Executar treino |
| POST | `/workout-plans` | ✓ | `{ name, workoutDays[7] }`; cada exercício leva `sets[{ typeId }]` (o backend deriva `targetSets` das séries válidas), faixa de repetições, RIR alvo, aumento de carga, `isBodyweight` e `primaryMuscle` do catálogo | `{ workoutPlan }` com `exercises[].sets[{ order, typeId }]` | Novo treino |
| GET | `/workouts/set-types` | ✓ | — | `{ workoutSetTypes[{ id, key, name, isWorkingSet, isCustom }] }` | Seletor de tipo de série (sistema por `key`, personalizados por `id`) |
| POST | `/workouts/set-types` | ✓ | `{ name, isWorkingSet? }` | `{ workoutSetType }` (409 se o nome já existir) | Seletor → Criar tipo personalizado |
| DELETE | `/workouts/set-types/:id` | ✓ | — | 204; séries planejadas voltam para "Válida" | Seletor → Remover tipo personalizado |
| PUT | `/workouts/plans/:id` | ✓ | `{ name, workoutDays[{ id, ..., exercises[{ id?, ..., sets[{ typeId }], minReps, maxReps, targetRepsInReserve, weightIncrementInKg }] }] }`; exercício sem `id` é criado, o que não vier é removido (arquivado se já tiver séries registradas) | `{ workoutPlan }` | Editar plano de treino |
| GET (SSE) | `/notification/stream` | ✓ | — | evento `weight-log-notification` | Sino da topbar (`useNotificationStream`) |

## TODO(api) — sem endpoint no backend

Implementados com mock tipado (`src/api/mocks/`) ou armazenamento local, sempre marcados com `TODO(api)` no código:

| Funcionalidade | Como está no app | Onde |
|---|---|---|
| Sequência (streak) de treinos | Calculada a partir do histórico local | `api/workout.ts`, `components/StreakCard.tsx` |
| Sessões de treino (`WorkoutSession` / `WorkoutSet` / `WorkoutSetType` existem só no schema) | Sessão em andamento e histórico salvos no aparelho (AsyncStorage) com o mesmo formato do schema: séries com tipo, reps, carga, RIR e observação. Detalhe de cada sessão em `workout/session/[id]` | `stores/workout.ts`, `types/workout-session.ts`, `components/workout/Session`, `components/workout/SessionReport` |
| Assinatura, planos e checkout | Planos mockados; botões mostram "em breve" | `api/subscription.ts`, `api/mocks` |
| Esqueci a senha | Mock (sem envio) | `api/auth.ts` |
| Troca de senha | Mock | `api/auth.ts`, Configurações |
| Excluir conta | Mock + logout | `api/auth.ts` |
| Exportar dados | Mock | `api/settings.ts` |
| Preferências de notificação | Salvas localmente (AsyncStorage) | `stores/preferences.ts` |
| Lista de notificações / marcar como lida | Eventos do SSE guardados localmente | `stores/notifications.ts` |
| Lembrete de pesagem | Notificação local semanal (`expo-notifications`) | `lib/reminders.ts` |
| Registro de push token | Não implementado | — |
| DELETE de entrada de hidratação | PATCH com `amountInMl: 0` (entradas zeradas são ocultadas) | `api/water.ts` |
| DELETE de registro de peso | Não implementado | — |
| Geração automática de plano de treino / dieta (`AUTO`) | Sugestão montada no app a partir das preferências, salva via `POST /workout-plans` | `lib/workoutTemplate.ts` |
| Atualizar preferência de treino (não há PATCH) | Preferências mostra só o resumo | Preferências |
| Atualizar nome / e-mail | Somente leitura | Configurações |
| Catálogo de exercícios (`GET /exercises?name&muscle&limit&offset` → `{ exercises[] }`) | Mock em `api/mocks/exercises.ts`; trocar `USE_EXERCISE_MOCKS` para `false` quando o endpoint existir | `hooks/queries/exercise/use-exercise-search.ts`, Novo treino |
| Faixa de repetições do plano (`minReps`/`maxReps` obrigatórios no `POST /workouts/plans`) | O plano pede só séries e descanso; o app envia uma faixa padrão pelo nível de experiência (`DEFAULT_REPS_RANGE_BY_EXPERIENCE`). As repetições reais são registradas por série na sessão | `constants/workout-templates.ts`, Novo treino |
| Notificações do descanso entre séries | Locais (Notifee): contagem regressiva fixa no Android e aviso "Descanso concluído" com ações "Ir para a próxima série" e "+30s", agendados só com o app em segundo plano | `utils/notifications/rest-timer`, `hooks/use-rest-timer-notifications.ts` |
| Progressão de carga e repetições (`GET /workout-exercises/:id/progression` → `{ progression: { action, title, description, target: { weightInKg, reps }, variationName } }`, contrato sugerido) | Calculada no app a partir do histórico local, com progressão dupla: exercício com carga soma reps até `maxReps` e sobe `weightIncrementInKg`; peso corporal soma reps e depois sugere variação mais difícil ou carga extra; duas sessões abaixo de `minReps` geram deload. Trocar `USE_PROGRESSION_MOCKS` para `false` quando o endpoint existir | `hooks/queries/workout/use-exercise-progression.ts`, `utils/workouts/progression`, `api/mocks/progression.ts`, `api/mocks/bodyweight-variations.ts` |
| Variações de exercícios de peso corporal (mais fácil / mais difícil) | Mock por nome do exercício | `api/mocks/bodyweight-variations.ts` |
| Excluir ou editar entrada de alimento (não há DELETE/PATCH em `/nutrition-entries/me`) | Não implementado; entradas só podem ser adicionadas | Dieta |
| Alimentos recentes / favoritos | Recentes salvos no aparelho (últimos 8, com a última quantidade) | `stores/recent-foods.ts`, Sheet de alimento |
| Histórico de planos de treino (`GET /workouts/plans/me` → `{ workoutPlans[{ id, name, goal, isActive, createdAt, trainingDaysCount }] }`, contrato sugerido) | Tela pronta, separando "Em uso" e "Anteriores". Hoje mostra o erro do 404 | `app/workout/plans/index.tsx`, `hooks/queries/workout/use-workout-plans.ts` |
| Detalhe de um plano (`GET /workouts/plans/:id` → `{ workoutPlan }` com `isActive` e `createdAt`) | Tela pronta, somente leitura, com "Editar plano" no ativo e "Usar este plano" nos anteriores | `app/workout/plans/[id].tsx`, `hooks/queries/workout/use-workout-plan.ts` |
| Voltar a usar um plano (`PATCH /workouts/plans/:id/activate`, desativa o atual) | Botão com confirmação no detalhe do plano | `hooks/mutations/workout/use-activate-workout-plan.ts` |
| Editar dieta ativa (`PUT /diets/:id`, mesmo corpo do `POST /diets` → `{ diet }`, contrato sugerido) | Tela pronta: `DietEditor` abre direto nos alimentos com as refeições da dieta ativa. Hoje responde 404 | `app/diet/edit.tsx`, `hooks/mutations/diet/use-update-diet.ts` |
| Detalhe de uma dieta (`GET /diets/:id` → `{ diet + meals[] }`, mesmo formato de `/diets/me/active`) | Tela pronta, somente leitura, com "Editar dieta" na ativa e "Usar esta dieta" nas anteriores | `app/diet/[id].tsx`, `hooks/queries/diet/use-diet.ts` |
| Voltar a usar uma dieta (`PATCH /diets/:id/activate`, desativa a atual) | Botão com confirmação no detalhe da dieta | `hooks/mutations/diet/use-activate-diet.ts` |
| `createdAt` em `GET /diets/me` e `isActive`/`createdAt` no `WorkoutPlanPresenter` | A lista de dietas (`GET /diets/me`, já existente) funciona; a data de criação só aparece quando o campo vier | `types/diet.ts`, `types/workout.ts` |

## Observações do backend

- `GET /users/me` exige onboarding completo; antes disso o guard usa só `/onboarding/status`.
- A meta de água fica gravada no `HydrationLog` de cada dia. Desde 2026-11-02 o `HydrationLogService` recalcula a meta do dia atual (e de datas futuras) a cada leitura e atualiza se mudou; dias passados mantêm a meta original.
- Registrar duas medidas do mesmo músculo no mesmo dia retorna 500 (constraint única) — o app mostra "Alguma dessas medidas já foi registrada hoje".
- `POST /diets` exige `dietPreference.generationType = MANUAL` (o app ajusta antes de criar).
- As metas de macros são calculadas uma vez e ficam em cache no backend; mudar o perfil pode não refletir imediatamente.
- O servidor faz `listen(PORT)` sem host: para testar em celular físico, ele precisa escutar em `0.0.0.0`.

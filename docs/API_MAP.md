# API_MAP — Movfit Mobile ↔ Backend

Base: `EXPO_PUBLIC_API_URL` (ex.: `http://<IP>:4949/v1`). Todas as rotas abaixo são relativas a `/v1`.

- **Auth:** `Authorization: Bearer <accessToken>`. Tokens (access 15 min + refresh 30 d) ficam no `expo-secure-store` (`src/api/client.ts`).
- **Refresh:** no 401 `EXPIRED_JSON_WEB_TOKEN`, o client chama `POST /auth/refresh` uma vez (fila única para requisições concorrentes) e repete a requisição. Qualquer outro 401 → logout → `/(auth)/login`.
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
| POST | `/onboarding` | ✓ | `{ profile, dietPreference, workoutPreference, bodyMeasurement? }` | 201 | Onboarding → Resumo |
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
| GET | `/me/nutrition-entries` | ✓ | `from`, `to` (= dia + 1) | `{ nutritionEntries[] }` | Dieta (itens das refeições) |
| POST | `/me/nutrition-entries` | ✓ | `{ foodId, amountConsumedInGrams, consumedAt, mealId?, dietId? }` | 201 | Sheet de alimento |
| GET | `/me/hydration-log/progress` | ✓ | `date?` | `{ hydrationLog: { targetConsumptionInMl, totalConsumed… } }` | Dashboard, Hidratação, Onboarding → Pronto |
| GET | `/me/hydration-logs/recent` | ✓ | `from`, `to` | `{ hydrationLogs[{ …, hydrationEntries[] }] }` | Hidratação (histórico do dia + 7 dias), Dashboard (sparkline) |
| POST | `/me/hydration-entries` | ✓ | `{ amountInMl }` | `{ hydrationEntry }` | Hidratação, Dashboard (otimista) |
| PATCH | `/me/hydration-entries/:logId/:entryId` | ✓ | `{ amountInMl }` | 200 | Hidratação → remover (`amountInMl: 0`) / desfazer |
| POST | `/weight-log` | ✓ | `{ weightInKg, date }` | `{ weightLog }` | Peso → Registrar |
| GET | `/me/weight-logs/evolution` | ✓ | `from?, to?` | `{ weightEvolution: { summary, history[] } }` | Peso, Dashboard |
| GET | `/me/body-measurements/suggested-muscles` | ✓ | — | `{ suggestedMuscles, availableMuscles }` | Onboarding → Medidas, Medidas |
| GET | `/me/body-measurement-logs/latest` | ✓ | — | `{ bodyMeasurementLog }` (404 = nenhum) | Medidas |
| GET | `/me/body-measurements/evolution` | ✓ | `muscles` (repetido), `from?` | `{ bodyMeasurementEvolution: { muscles[] } }` | Medidas (LineChart + resumo) |
| POST | `/body-measurement-logs` | ✓ | `{ date, measurements[{ muscle, valueInCm }] }` | `{ bodyMeasurementLog }` | Medidas → Nova medição |
| GET | `/workout-plans/active` | ✓ | — | `{ workoutPlan \| null }` | Dashboard, Treino, Executar treino |
| POST | `/workout-plans` | ✓ | `{ name, goal, workoutDays[7] }` | `{ workoutPlan }` | Novo treino |
| GET (SSE) | `/notification/stream` | ✓ | — | evento `weight-log-notification` | Sino da topbar (`useNotificationStream`) |

## TODO(api) — sem endpoint no backend

Implementados com mock tipado (`src/api/mocks/`) ou armazenamento local, sempre marcados com `TODO(api)` no código:

| Funcionalidade | Como está no app | Onde |
|---|---|---|
| Sequência (streak) de treinos | Calculada a partir do histórico local | `api/workout.ts`, `components/StreakCard.tsx` |
| Histórico / sessões de treino (`WorkoutSession` existe só no schema) | Salvo no aparelho ao concluir um treino | `stores/workout.ts` |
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
| Tipo de série e observações por exercício do plano | Guardados só no rascunho do novo treino (`setTypeId`, `notes`); não são enviados no `POST /workouts/plans` | `components/workout/PlanBuilder`, Novo treino |
| Tipos de série personalizados do usuário | Salvos localmente (AsyncStorage), com `id` estável para acompanhar a evolução por tipo | `stores/custom-set-types.ts` |

## Observações do backend

- `GET /users/me` exige onboarding completo; antes disso o guard usa só `/onboarding/status`.
- Registrar duas medidas do mesmo músculo no mesmo dia retorna 500 (constraint única) — o app mostra "Alguma dessas medidas já foi registrada hoje".
- `POST /diets` exige `dietPreference.generationType = MANUAL` (o app ajusta antes de criar).
- As metas de macros são calculadas uma vez e ficam em cache no backend; mudar o perfil pode não refletir imediatamente.
- O servidor faz `listen(PORT)` sem host: para testar em celular físico, ele precisa escutar em `0.0.0.0`.

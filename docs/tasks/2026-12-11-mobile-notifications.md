# Notificações locais: correção e lembretes de água e refeições

Data: 2026-12-11

## Contexto

O app agenda todas as notificações locais com `@notifee/react-native` 9.1.8, e não com `expo-notifications`. O `expo-notifications` (~58.1.9) está no `package.json`, mas nenhum arquivo de `src/` o importa. Por isso `setNotificationHandler`, o plugin no `app.json` e os triggers `SchedulableTriggerInputTypes` não se aplicam. A cadeia real é esta:

1. `src/app/(panel)/_layout.tsx` monta `useRemindersSync`, `useWeightReminderSync` e `useNotificationEvents`. `root-stack.tsx` monta `useRestTimerNotifications`. Todos os hooks estão montados.
2. `useRemindersSync` monta os lembretes de cada tipo e chama `reminderService.sync`, que chama `replaceReminders`.
3. `replaceReminders` cancela os triggers antigos, confere a permissão, cria o canal Android `reminders` (importância HIGH) e agenda triggers `TriggerType.TIMESTAMP`.

## Causas raiz

1. **A permissão de notificação nunca era pedida para os lembretes que já vêm ligados.**
   - `src/stores/preferences/index.ts:13-16`: os quatro lembretes começam com `true`.
   - `src/hooks/notifications/use-reminder-toggle.ts:14`: o único pedido de permissão ligado aos lembretes só acontece quando o usuário liga um toggle. Como eles já vêm ligados, o usuário nunca chega a ligar.
   - `src/utils/notifications/reminders/replace-reminders/index.ts:19`: sem permissão, a função retorna em silêncio, sem agendar nada e sem avisar.
   - No iOS, e no Android 13+ (`POST_NOTIFICATIONS` em tempo de execução), a permissão começa negada. A documentação do Notifee confirma isso. O resultado era nenhum lembrete agendado. O manifesto do core do Notifee já declara `POST_NOTIFICATIONS`, então o problema não estava na configuração nativa.
2. **Lembretes de refeição só existiam com dieta ativa.** Em `src/hooks/notifications/use-reminders-sync/use-meal-reminders.ts` (versão anterior, linha 24), sem dieta `meals.data` fica indefinido e a lista de lembretes saía vazia.
3. **O lembrete de água ficava espaçado demais** (10h, 13h, 16h e 19h) em relação ao padrão pedido.

Itens verificados que não são causa raiz:
- O `expo-notifications` instalado e sem uso não atrapalha. No iOS, o `NotificationCenterManager` encadeia o delegate anterior, e o `HandlerModule` só intercepta quando o JS observa os eventos dele, o que nunca acontece.
- O canal Android é criado antes de agendar.
- O gate de hidratação das preferências está correto.
- O fuso horário vem do perfil, por `TZDate`.
- O cronômetro de descanso pede permissão ao iniciar o treino (`use-workout-execution.ts:17`).

## Alterações

| Arquivo | Mudança | Motivo |
| --- | --- | --- |
| `src/hooks/notifications/use-notification-permission-request.ts` (novo) | Pede a permissão uma vez, quando há algum lembrete ligado, e informa quando o pedido terminou, seja aceito, negado ou com falha. | Corrige a causa 1. |
| `src/hooks/notifications/use-reminders-sync/index.ts` | O `isReady` de cada sync agora espera as preferências hidratadas e o pedido de permissão concluído. Se nenhum lembrete estiver ligado, o sync roda direto para cancelar os agendados. | Evita checar a permissão antes da resposta do usuário. Assim o primeiro sync já agenda. |
| `src/constants/notifications/reminders.ts` | Água a cada 2 h, das 10h às 20h. Novo `DEFAULT_MEAL_REMINDERS` com café às 08:00, almoço às 12:30, lanche às 16:00 e jantar às 20:00. `DAILY_REMINDER_SCHEDULED_DAYS` passou de 3 para 2. | Segue o padrão pedido. Manter 2 dias deixa o total abaixo do limite de 50 triggers no Android e de 64 no iOS: cerca de 36 a 40, contra 46 antes. Cada sync avança a janela. |
| `src/copies/notifications/reminders.ts` | Nomes das refeições padrão. | Texto visível ao usuário fica nas copies. |
| `src/utils/notifications/reminders/build-meal-reminders/{index,types}.ts` | Novo parâmetro `isCalorieTargetMetToday`, que pula as refeições restantes de hoje quando a meta de calorias já foi batida. `meals` aceita só `id`, `name` e `scheduledTimeInSeconds`. | Cumpre "só lembrar quando a meta não foi atingida". Também permite usar as refeições padrão. |
| `src/hooks/notifications/use-reminders-sync/use-meal-reminders.ts` | Usa os horários da dieta ativa quando há dieta, e as refeições padrão quando não há. Lê a meta de calorias de `useNutritionProgress` (`keys.nutritions.progress`). Uma falha nessa consulta só desliga a checagem de calorias e não bloqueia o sync. | Corrige a causa 2 e completa o requisito 3. |

### Regras de disparo

- **Água:** o ritmo esperado cresce de forma linear das 08:00 às 20:00 (janela já existente). Um horário de hoje é pulado quando o consumo já cobre o esperado para aquele horário. Com a meta diária batida, nenhum lembrete sai hoje. Isso já existia em `buildHydrationReminders` e continua igual.
- **Refeições:** um horário de hoje é pulado quando aquela refeição da dieta já tem registro ou quando a meta de calorias do dia foi atingida.
- **Ressincronização:**
  - Quando o progresso de água ou de nutrição muda, a mutação invalida a query, o hook recalcula os lembretes e o `useReminderSync` reagenda.
  - Ao voltar para o primeiro plano, o `useForegroundNow` atualiza o `from` e tudo é reagendado.
  - O fuso é o do perfil (`TZDate`).
- **Preferências:** cada tipo respeita o toggle correspondente em `NOTIFICATION_OPTIONS`. Desligado, os triggers daquele tipo são cancelados.

## Verificação

- `pnpm typecheck`: sem erros.
- `npx biome check src`: sem problemas.
- Autoverificação com asserts (`tsx`, script fora do repositório, porque o projeto não tem runner de testes). Os cinco casos passaram:
  - Grade de água às 09:00 sem consumo.
  - Pulo por ritmo com 50% da meta às 14h.
  - Meta de água batida.
  - Refeição registrada.
  - Meta de calorias batida.
- Não foi possível rodar em dispositivo ou emulador. A entrega real das notificações não foi testada.

## Riscos e pendências

- **Primeiro acesso:** o pedido de permissão agora aparece ao entrar no painel, porque os lembretes vêm ligados. Se o usuário negar, nada é agendado até ele liberar nos ajustes do sistema. O próximo foreground reagenda.
- **Android:** os triggers `TIMESTAMP` usam o WorkManager por padrão, então o Doze pode atrasar a entrega por alguns minutos. Exatidão exigiria `alarmManager` e a permissão `SCHEDULE_EXACT_ALARM`.
- **Dias futuros:** os lembretes de amanhã são agendados sem saber o consumo. Se o usuário não abrir o app, eles disparam mesmo que ele esteja em dia.
- **Horário de verão:** os horários somam segundos ao início do dia. Em dia de troca de horário, podem sair com 1 h de diferença. O comportamento já existia.
- **Idiomas:** o projeto só tem copies em português (não há estrutura de i18n para inglês e espanhol). Os novos textos seguem esse padrão.
- **Dependência sem uso:** o `expo-notifications` continua instalado sem uso. Removê-lo exige rebuild nativo e ficou fora do escopo.

## Sessão: sair só com 401 e revisão

### Mudança A: encerrar a sessão apenas com 401

**Motivo:** o pedido foi encerrar a sessão só quando o servidor responde 401. Erros de rede ou do servidor devem manter a sessão, para que o app abra com o cache.

- `src/lib/axios/protected-api.ts`: quando o refresh falha, a sessão só é limpa se o próprio refresh respondeu 401. Sem rede, com timeout ou com 5xx, os tokens ficam.
- `src/services/session-service.ts` (`restoreSession`): só limpa com `ApiError` de status 401 que não seja `INCOMPLETE_ONBOARDING`.
- `src/components/shared/layout/root-stack.tsx`: com um `me` em cache, um refetch que falha não mostra mais a tela de erro. `isAuthenticated` passa a usar `me.data !== undefined`.

### Revisão da mudança A

- **Token revogado ou expirado:** o backend responde 401 (`INVALID_JWT`, `EXPIRED_JWT`, `REVOKED_JWT`, inclusive após troca de senha). A sessão é encerrada.
- **Conta excluída (bug corrigido):** o guard JWT responde 401, e o `/auth/refresh` passou a responder **401 `INVALID_JWT`** para usuário que não existe mais (antes era 404 `USER_NOT_FOUND`, corrigido no backend). Com isso, a regra de "só 401" em `protected-api.ts` já encerra a sessão, sem exceção por código. Rate limit (429), 5xx e falta de rede continuam mantendo a sessão.
- **Loop de retry:** não há. O `_retry` impede um segundo refresh para a mesma requisição, o refresh usa o `publicApi` (sem interceptor) e o `retry` das queries não repete erros 4xx.
- **Onboarding incompleto:** o backend responde 403 `INCOMPLETE_ONBOARDING`. Isso não passa pelo refresh, e o `restoreSession` e o `RootStack` continuam tratando o caso.
- **Início offline sem cache:** o `restoreSession` é aguardado, falha sem limpar a sessão, a query `me` falha e, sem dados, a tela de erro aparece com o botão de tentar de novo.
- **Outros `clearSession`:** em `auth-service.ts` (signin, signup e social), a chamada só roda quando o login falha, ou seja, sem sessão ativa. No `local-user-data-service.ts`, roda no logout explícito. Nenhum dos dois contradiz o pedido. Quando os tokens somem fora de uma limpeza explícita, `localUserDataService.clearOnSessionEnd` roda o `clear()` completo (cache em memória e persistido, stores e lembretes).

### Revisão da mudança B (notificações)

- **Causa raiz confirmada:** os toggles vêm ligados por padrão (`stores/preferences`). A permissão só era pedida ao ligar um toggle (`useReminderToggle`), no treino e no lembrete de peso. Por isso, no iOS e no Android 13+, `hasNotificationPermission` retornava falso e `replaceReminders` saía em silêncio. Segundo a documentação do Notifee, no Android 13+ a notificação fica bloqueada até o pedido em runtime. O manifest do Notifee 9.1.8 já declara `POST_NOTIFICATIONS` e `SCHEDULE_EXACT_ALARM`.
- **Fluxo de permissão:** está correto. O sync espera o pedido terminar, inclusive quando o usuário nega ou o pedido falha, e roda direto quando todos os toggles estão desligados, o que cancela os lembretes.
- **Limite de triggers:** o Notifee documenta no máximo 50 triggers `TIMESTAMP` no Android e 64 no iOS. Com 2 dias: água até 12, refeições até 12 (dieta com até 6 refeições), treino até 7 e resumo semanal 1. O total fica abaixo do limite.
- **Regras de pulo:** a água pula horários já cobertos pelo ritmo e, com a meta batida, não sai nenhum lembrete hoje. As refeições pulam a refeição já registrada ou o dia inteiro quando a meta de calorias foi atingida. Uma falha no progresso só desliga a checagem de calorias.
- **Ressincronização e fuso:** a mutação de entrada invalida `keys.nutritions.all()`, e o foreground atualiza o `from`. O `TZDate` usa o fuso do perfil.
- **Toggle desligado:** com o toggle desligado, os lembretes ficam vazios e `isReady` fica verdadeiro, então os triggers daquele tipo são cancelados.

### Riscos restantes

- **Refeições sem dieta:** os horários padrão (café, almoço, lanche, jantar) nunca são pulados por registro, porque as entradas sem dieta não têm `mealId` de refeição. Só a meta de calorias evita o lembrete.
- **Permissão negada:** o pedido roda a cada montagem do painel. O Android mostra o diálogo no máximo duas vezes, e o iOS uma. Se o usuário negar, os toggles continuam aparecendo ligados, mas nada é agendado.
- **Expiração por 401:** a sessão é encerrada, mas os lembretes já agendados não são cancelados (só o logout explícito chama `cancelAll`). Eles podem disparar por até 2 dias.
- **Sem abrir o app:** com `DAILY_REMINDER_SCHEDULED_DAYS = 2`, quem não abre o app por mais de dois dias para de receber lembretes diários.
- **Não testado em dispositivo:** não houve teste real. O projeto não tem runner de testes.

### Verificação

- `pnpm typecheck`: sem erros.
- `npx biome check src`: sem problemas.

## Riscos restantes: correções

A expiração por 401 (cancelar lembretes quando a sessão cai) ficou com outra pessoa e não foi tratada aqui.

### 1. Refeições sem dieta nunca eram puladas por registro

- **Correção:** sem dieta ativa, cada entrada de hoje conta para o horário padrão mais próximo do momento em que foi registrada (`entry.date`, que no dia de hoje é o `consumedAt` real). Isso equivale a janelas entre os pontos médios dos horários vizinhos: café até 10:15, almoço de 10:15 a 14:15, lanche de 14:15 a 18:00 e jantar depois das 18:00. Quem registra às 11:00 não recebe o lembrete do almoço das 12:30. Com dieta, continua valendo o `mealId` da refeição da dieta.
- **Arquivos:** `src/utils/notifications/reminders/find-nearest-meal-id.ts` (novo) e `src/hooks/notifications/use-reminders-sync/use-meal-reminders.ts`. Usa os dados de `useNutritionEntries` (`keys.nutritions.entries`), sem requisição nova.
- **Limite:** uma entrada registrada para outro dia (data retroativa) não afeta hoje, porque a lista já vem filtrada pelo dia.

### 2. Permissão negada

- **Correção:**
  - O pedido automático acontece no máximo uma vez por instalação. O store de preferências agora persiste `hasRequestedNotificationPermission` (`src/stores/preferences`), e `useNotificationPermissionRequest` só pede quando ele é falso. Stores salvos antes da mudança não têm o campo, então quem já usava o app recebe um único pedido a mais.
  - `useReminderToggle` confere a permissão ao montar e a cada volta ao primeiro plano (`AppState` `active`). Com a permissão bloqueada, os toggles aparecem desligados (na tela de configurações e na folha de hidratação), mas a escolha salva é mantida e volta quando a permissão é liberada.
  - Na tela de configurações, a seção "Lembretes" mostra a linha "Notificações bloqueadas", que abre os ajustes do sistema.
  - Ligar um toggle com a permissão bloqueada pede a permissão. Se o sistema não mostrar mais o diálogo ou o usuário negar, aparece um toast com a ação "Abrir ajustes", em vez de falhar em silêncio.
  - `openNotificationSettings` (novo, `src/utils/notifications/open-notification-settings.ts`) usa `notifee.openNotificationSettings()` no Android. No iOS essa função do Notifee não faz nada (conferido no código da 9.1.8), por isso usa `Linking.openSettings()`, que abre os ajustes do app, onde fica a chave de notificações.
  - Ao voltar dos ajustes, o `useForegroundNow` do `useRemindersSync` atualiza o `from`, os lembretes são recalculados e o `replaceReminders` confere a permissão de novo. Liberar nos ajustes já reagenda tudo.
- **Fonte:** documentação do Notifee (permissões no Android: "se as notificações estiverem desativadas, ofereça abrir os ajustes com `openNotificationSettings`"). Guia de permissões do Android: o sistema para de mostrar o diálogo depois de duas negativas, e o app deve explicar e levar aos ajustes. Apple HIG: o pedido aparece uma vez e mudanças posteriores são feitas nos Ajustes.
- **Limite:** se o usuário liberar pelo diálogo do Android (só possível depois de uma única negativa) com o toggle já salvo como ligado, o reagendamento depende do próximo foreground. Normalmente o diálogo já provoca essa troca de estado do app.

### 3. Lembretes paravam depois de 2 dias sem abrir o app

- **Correção:** água e refeições agora usam um trigger por horário, com `repeatFrequency: RepeatFrequency.DAILY`. A primeira ocorrência é a próxima que não foi pulada: hoje, se o horário ainda não passou e a meta não está em dia, e amanhã nos outros casos (`get-next-daily-occurrence.ts`, novo). Os IDs passaram a ser por horário (`hydration-reminder-<índice>`, `meal-reminder-<id da refeição>`), e os antigos são cancelados pelo prefixo.
- **iOS:** o Notifee monta o trigger diário como `UNCalendarNotificationTrigger` que compara só hora, minuto e segundo (`NotifeeCoreUtil.m`). A documentação avisa que "o primeiro disparo não pode ser adiado" em HOURLY, DAILY e WEEKLY. Com isso, um horário pulado hoje e ainda no futuro dispararia hoje mesmo. Nesse caso, e só no iOS, o horário vira dois triggers únicos (amanhã e depois de amanhã, `DAILY_REMINDER_SCHEDULED_DAYS`), e o próximo sync volta ao trigger repetido. Horários que já passaram hoje e todos os horários no Android usam o trigger repetido direto.
- **Limite de triggers:** água 6, refeições 1 por refeição (o dobro no pior caso do iOS), treino até 7, resumo semanal 2, pesagem 6 e descanso 1. Com uma dieta de 6 refeições, o pior caso fica em cerca de 40, abaixo de 50 no Android e 64 no iOS.
- **Horário de verão:**
  - iOS: o trigger compara a hora local, então continua no mesmo horário de relógio depois da troca.
  - Android: o Notifee soma 24 h fixas (86.400.000 ms) a cada repetição. Depois de uma troca de horário, o lembrete sai 1 h deslocado até o próximo foreground, quando o sync recalcula a partir do relógio local no fuso do perfil.
- **Comportamento:** quem não abre o app também não registra nada, então os lembretes disparam todos os dias, o que é o esperado.
- **Limite:** treino (7 dias) e resumo semanal (2 semanas) continuam com janela fixa, porque não faziam parte deste risco. Se o usuário ficar mais de uma semana sem abrir o app, os lembretes de treino param.

### 4. Doze e alarmes exatos no Android

- **Correção:** os triggers dos lembretes (`replaceReminders`) e da pesagem (`weight-reminder-service.ts`) passaram a usar `alarmManager: { type: AlarmType.SET_AND_ALLOW_WHILE_IDLE }`. É um alarme inexato que pode disparar durante o Doze e não exige `SCHEDULE_EXACT_ALARM`. No código nativo do Notifee 9.1.8, a checagem `canScheduleExactAlarms` só bloqueia `SET_EXACT`, `SET_EXACT_AND_ALLOW_WHILE_IDLE` e `SET_ALARM_CLOCK`. O tipo padrão quando `alarmManager` é informado sem tipo é `SET_EXACT`, por isso o tipo é explícito.
- **Manifesto:** o AAR do Notifee declara `SCHEDULE_EXACT_ALARM`. Como nada no app usa alarme exato, a permissão entrou em `android.blockedPermissions` no `app.json`, que gera `tools:node="remove"` no prebuild. O app não declara `USE_EXACT_ALARM`.
- **Cronômetro de descanso:** verificado antes do bloqueio. A notificação de fim de descanso usa `TriggerType.TIMESTAMP` sem `alarmManager`, ou seja, WorkManager, e a notificação de progresso é exibida na hora. Nenhuma das duas depende de alarme exato, então o comportamento continua igual.
- **Fonte:** guia do Android sobre alarmes ("prefira alarmes inexatos; `setAndAllowWhileIdle` para disparar no Doze"). Política do Google Play sobre alarmes exatos (`USE_EXACT_ALARM` só para apps de alarme e calendário; `SCHEDULE_EXACT_ALARM` só quando a função central exige horário exato). No Android 14+, `SCHEDULE_EXACT_ALARM` vem negada por padrão para apps novos. Documentação do Notifee (`AlarmType`, `TimestampTrigger.alarmManager`).
- **Limite:** o alarme inexato pode atrasar alguns minutos, e o Doze limita alarmes "allow while idle" a cerca de um a cada 9 minutos por app. Para lembretes de água e refeição isso é aceitável. Se o fim do descanso precisar de precisão com a tela bloqueada, o caminho compatível com a política é pedir `SCHEDULE_EXACT_ALARM` com explicação (e tirá-la de `blockedPermissions`) ou usar um serviço em primeiro plano.

### 5. Momento do primeiro pedido de permissão

- **Verificação:** os toggles continuam ligados por padrão. O pedido acontece quando o `(panel)/_layout.tsx` monta, e essa rota só fica acessível com o usuário autenticado e com o onboarding concluído (`Stack.Protected` em `root-stack.tsx`). Ou seja, o pedido já vem depois do onboarding, quando o usuário entende para que servem os lembretes, como recomendam a Apple HIG e o guia de permissões do Android. O momento não mudou. A diferença é que agora o pedido automático acontece uma vez só.

### Verificação

- `pnpm typecheck`: sem erros.
- `npx biome check src`: sem problemas nos arquivos alterados. O único erro restante é um import sem uso em `src/lib/axios/protected-api.ts`, arquivo que está sendo editado em paralelo por outra pessoa.
- Autoverificação com asserts (`tsx`, script fora do repositório, em `/tmp/claude-1000/s/547197437356/scratchpad/reminders-self-check.ts`), rodada com o fuso da máquina e com `TZ=UTC`. Cobre:
  - Janelas das refeições (limites 10:15, 14:15 e 18:00, começo e fim do dia).
  - Próxima ocorrência: hoje, pulado hoje (amanhã), já passou (amanhã), exatamente agora (amanhã) e fuso do perfil diferente do da máquina.
- Não foi possível testar em dispositivo ou emulador. A entrega real dos triggers repetidos, o comportamento no Doze, o fallback do iOS e o bloqueio da permissão no manifesto (exige `expo prebuild` ou build nativo) não foram verificados na prática.

## Limites restantes: logout interrompido e sync durante o logout

### Mudanças

- **Logout interrompido (`use-restore-session.ts`):** se o app for fechado no meio da limpeza do logout, o cache de queries e os stores persistidos podiam sobreviver sem tokens, e o próximo usuário veria esses dados por um instante. Agora, na abertura, depois que o store de sessão hidrata e não há tokens, o app roda `localUserDataService.clear()` antes de restaurar o cache persistido (já vazio) e de checar a sessão. O `isRestoring` só fica `false` depois disso, então a tela de login não aparece antes da limpeza terminar.
- **Reset dos stores (`local-user-data-service.ts`):** cada store só é resetado depois de terminar de carregar do disco; antes disso, a hidratação em andamento poderia gravar os dados antigos por cima do reset. Os resets rodam em `Promise.all`.
- **Checagem de sessão ao agendar (`can-schedule-reminders.ts`, novo):** `tokens !== null` e permissão de notificação. Substitui `hasNotificationPermission` em `replaceReminders` e em `weight-reminder-service.ts`. Como `clearSession()` roda de forma síncrona no início da limpeza, qualquer sync que rode depois disso não agenda nada.
- **Fila da pesagem (`weight-reminder-service.ts`):** o `cancel` entra na mesma fila do `sync` (`enqueue`), como já acontecia no `reminderService`. Assim o cancelamento do logout sempre roda depois de um agendamento que já estava em andamento.

### Revisão

- **Hidratação (Zustand 5.0.15, `persist`):** `hasHydrated()` e `onFinishHydration()` são chamados no mesmo tick, e a hidratação termina numa microtask, então não existe janela entre a checagem e a inscrição. Nenhum store da lista usa `skipHydration`.
- **Problema encontrado e corrigido:** quando a hidratação falha (JSON corrompido no AsyncStorage, erro de leitura ou `migrate` que lança), o `persist` só chama `onRehydrateStorage` com o erro: `hasHydrated()` continua `false` e os listeners de `onFinishHydration` nunca rodam. A espera ficaria pendurada para sempre, e como o `clear()` agora roda em toda abertura sem sessão, o app ficaria preso no carregamento (e o `isClearing` ficaria `true`, desligando o `clearOnSessionEnd`). A correção troca a espera por `await store.persist.rehydrate()` quando o store ainda não hidratou. O `rehydrate` sempre termina, inclusive com erro, e invalida a hidratação em andamento (contador `hydrationVersion`), então os dados antigos não voltam. Depois disso o reset grava o estado inicial, o que também conserta o dado corrompido no disco. O custo é uma leitura extra do AsyncStorage, só para stores que ainda não tinham hidratado.
- **`clear()` em toda abertura sem sessão:** só mexe na sessão, no cache de queries, nos stores de dados do usuário, nos tokens, nos lembretes agendados e no cache persistido. Preferências, tema, guia de treino e onboarding (que vem do usuário na API) não estão na lista, então primeira abertura, boas-vindas e preferências não mudam. Sem usuário logado, nada disso tinha dado útil.
- **Loop com `clearOnSessionEnd`:** o `clear()` liga `isClearing` antes do `clearSession()`, então a inscrição ignora a própria queda de tokens. Na abertura sem sessão, os tokens já são `null` e não há transição. Um 401 no `restoreSession` em segundo plano dispara o `clear()` uma vez, como esperado.
- **Lembretes durante o logout:** um sync que já passou da checagem termina antes do `cancelAll`/`cancel` (as filas são por tipo e a da pesagem é única), e um sync que rode depois do `clearSession()` não agenda nada. Fora isso, só o cronômetro de descanso cria notificações (`createTriggerNotification`/`displayNotification`), e ele pertence ao treino ativo, então ficou como está.
- **Limite:** se o usuário fizer login de novo antes do `clear()` do logout terminar, o `cancelAll` e a remoção dos tokens ainda pendentes podem atingir a nova sessão. Na prática a limpeza leva milissegundos e passa pela navegação até o login, então ficou sem tratamento. A falha de hidratação do próprio store de sessão continua travando a abertura, como antes destas mudanças.

### Verificação

- `pnpm typecheck`: sem erros.
- `npx biome check src`: sem problemas.
- Autoverificação com asserts contra o Zustand instalado (`/tmp/claude-1000/s/547197437356/scratchpad/rehydrate-check.mjs`): com um store de JSON corrompido e outro válido ainda hidratando, o reset termina, os dois ficam no estado inicial e o disco recebe o estado inicial.

## Login durante a limpeza do logout e falha ao carregar a sessão

### Mudanças

- **Login durante a limpeza (`local-user-data-service.ts`, `session-service.ts`):** o `clear()` agora reaproveita uma única promessa (`pendingClear`) enquanto a limpeza roda. O `isClearing` é ligado de forma síncrona antes do `clearUserData`, que chama `clearSession()` também de forma síncrona, então o `clearOnSessionEnd` ignora a queda de tokens causada pela própria limpeza. O novo `waitForClear()` devolve a limpeza pendente (com erros engolidos), e o `startSession`, usado por todos os logins (`signin`, `signup` e login social em `auth-service.ts`), espera por ele antes de gravar os tokens. Assim, o restante da limpeza (remoção dos tokens, `cancelAll` dos lembretes) não apaga a sessão nova. Isso fecha o limite registrado na seção anterior.
- **Falha ao carregar a sessão (`use-restore-session.ts`):** em vez de `hasHydrated`/`onFinishHydration`, o hook faz `await useSession.persist.rehydrate()` quando o store ainda não hidratou e só depois roda a restauração. Com erro, o `onFinishHydration` nunca dispara e a abertura ficava presa no carregamento.

### Revisão

- **Semântica do `rehydrate` (Zustand 5.0.15, conferida no código instalado e com asserts):** a promessa sempre resolve, inclusive com erro de leitura, JSON inválido ou `migrate` que lança. O erro vai só para o `onRehydrateStorage`, os tokens ficam `null` e `hasHydrated()` continua `false`. Com isso o caminho sem sessão roda o `clear()`, que grava o estado inicial por cima do dado corrompido. O `rehydrate` incrementa o `hydrationVersion`, então a hidratação inicial em andamento é descartada e não aplica os dados duas vezes.
- **Import circular:** `session-service` passa a importar `local-user-data-service`, mas nada no grafo de `local-user-data-service` importa `session-service` (só `auth-service` e `use-restore-session` importam). Não há ciclo.
- **Problema encontrado e corrigido (StrictMode):** uma chamada de `rehydrate` descartada por outra resolve antes de os dados chegarem. No StrictMode, o efeito roda, é desmontado e roda de novo. O segundo `rehydrate` descartava o primeiro, e o `.then` do primeiro efeito rodava `restoreSession` com os tokens ainda `null`. O `clear()` então gravava `tokens: null` no disco e podia apagar a sessão salva. Antes, o cleanup cancelava a inscrição em `onFinishHydration`. A correção usa uma flag `isActive`, desligada no cleanup, e só o efeito ativo restaura. Ao desmontar, o comportamento é o mesmo de antes.
- **Problema encontrado e corrigido (`protected-api.ts`):** um refresh em andamento durante o logout chamava `setTokens` depois do `clearSession()` e trazia a sessão de volta, gravada no disco, enquanto a limpeza apagava o resto. Agora os tokens novos só são gravados se o `refreshToken` da sessão ainda for o mesmo que foi enviado. Isso também cobre o logout seguido de outro login. Se a sessão acabou, a nova tentativa da requisição falha com 401 no interceptor de requisição.
- **`use-change-password.ts` (`setTokens`):** não foi alterado. Para disputar com uma limpeza, o usuário teria que sair da tela e fazer logout antes da resposta da troca de senha. Ainda é possível, mas bem improvável.

### Verificação

- `pnpm typecheck`: sem erros.
- `npx biome check src`: sem problemas.
- Asserts contra o Zustand instalado (`/tmp/claude-1000/s/547197437356/scratchpad/rehydrate-supersede.mjs`): o `rehydrate` descartado resolve antes de aplicar os dados, o seguinte aplica, e os casos de JSON inválido e `migrate` que lança resolvem com `tokens` `null`.

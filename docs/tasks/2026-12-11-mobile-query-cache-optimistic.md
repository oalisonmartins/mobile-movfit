# Revisão: cache persistido, atualizações otimistas e hidratação (mobile)

Data: 2026-12-11

## Pedido

1. Implementar atualizações otimistas.
2. Reduzir o tempo em Skeleton/Loading com cache ou carregamento otimista nas queries.
3. Usar `useQuery`/`useMutation` só onde for necessário; o resto no padrão da casa (`useState` + função assíncrona, como em `src/hooks/use-signout.ts`).
4. Hidratação: depois de registrar água, `hydrationLog`/progresso atualizavam quase na hora, mas `hydrationEntries` demorava. Corrigir.

## Mudanças e motivos

### Cache persistido (requisito 2)

- `src/lib/query/persist.ts` (novo): salva o cache do TanStack Query no AsyncStorage (`dehydrate`/`hydrate`), com validade de 24h e gravação com debounce de 1s. Valores `Date` são marcados ao salvar e reconstruídos ao restaurar, porque `Diet`/`WorkoutPlan` têm `createdAt: Date` e o JSON os transformaria em string. Motivo: as telas abrem com o último dado conhecido em vez de Skeleton.
- `src/lib/query/client.ts`: `gcTime` de 24h. Motivo: com o padrão de 5 min, o dado restaurado seria coletado antes de alguém usá-lo.
- `src/hooks/use-restore-session.ts`: restaura o cache primeiro; se já houver `me` em cache, o splash não espera o `/users/me` (a sessão é validada em segundo plano). Motivo: abertura do app mais rápida.
- `src/services/local-user-data-service.ts`: apaga o cache persistido no logout e na exclusão de conta. Motivo: não vazar dados para o próximo usuário.

### Hidratação (requisito 4)

- Causa raiz: o patch otimista só alterava a query de progresso; as entradas só chegavam depois do `invalidate` + refetch.
- `src/lib/query/optimistic/hydration.ts`: `addEntry`/`removeEntry`/`replaceEntry` alteram também a query de logs do dia (criando o log do dia a partir do progresso, se ainda não existir), e recalculam `totalConsumed`.
- `use-create-hydration-entry.ts`: insere uma entrada temporária (`optimistic-<timestamp>`) e a troca pela entrada do servidor no `onSuccess`.
- As mutações de criação e exclusão compartilham `mutationKey: keys.hydrations.all()`, e `invalidate` só refaz a busca quando não há outra mutação de hidratação em andamento (`isMutating > 1`). Conferido no código do `@tanstack/query-core` 5.104.1: o `onSettled` roda antes do `dispatch` de sucesso, então a própria mutação ainda conta como pendente; o `> 1` está correto.
- `use-undo-hydration-entry-deletion.ts` removido: o desfazer agora usa a mutação de criação com `consumedAt`, e passa a ser otimista também.

### Atualizações otimistas (requisito 1)

- Patches no cache com rollback (`onMutate` + `cancelQueries`, `onError: rollback`, `onSettled: invalidate`) para: ativar/desativar dieta (`optimistic/diet.ts`), ativar plano de treino (`optimistic/workout.ts`), arquivar/desarquivar/excluir receita (`optimistic/recipe.ts`) e excluir tipo de série.
- `use-diet-detail.ts`, `use-recipe-detail.ts`, `use-workout-plan.ts`: navegam na hora e usam `mutateAsync().then/catch` para os toasts. Motivo: os callbacks de `mutate()` não disparam depois que o componente desmonta; a promise de `mutateAsync` dispara.
- `use-diet.ts`: o diálogo de desativação fecha na hora.

### Remoção de `useMutation` sem cache para gerenciar (requisito 3)

- Removidos `use-export-data.ts`, `use-delete-account.ts`, `use-upload-image.ts` e `use-step-sync.ts`. A lógica foi para `use-settings.ts`, `use-cover-image-picker.ts` e `use-step-adjustment.ts` no padrão `useState` + função assíncrona; a lógica de passos foi para `src/services/step-adjustment-service.ts`, mantendo as classes de erro e o `invalidateAfterStepsChange` (agora aguardado dentro do serviço, como antes no `onSuccess`).
- Varredura em `src/hooks`: todos os `useMutation` restantes mexem no cache (`invalidate`, `setQueryData` ou `onMutate`) e todos os `useQuery` restantes leem dados do servidor. Nenhum uso desnecessário restante, e nada que foi reescrito precisava de `useMutation`.

## Correção feita na revisão

- **Vazamento de dados entre usuários quando a sessão expira** (`src/lib/query/persist.ts`). `clearSession()` é chamado sozinho em `protected-api.ts` (falha no refresh), em `session-service.ts` (falha no `/users/me` da restauração) e em `auth-service.ts`. Esses caminhos limpam só os tokens, então o cache em memória e o cache persistido do usuário anterior continuavam lá, por até 24h, e apareciam para o próximo usuário que entrasse. Antes da persistência isso ficava restrito à memória, por 5 min. Correção: em `restorePersistedQueryCache`, uma assinatura de `useSession` chama `queryClient.clear()` e `clearPersistedQueryCache()` quando os tokens passam de preenchidos para `null`. Como `clear()` roda antes do `clearTimeout`, nenhum save pendente regrava o cache.

## Verificação

- `pnpm typecheck`: sem erros (antes e depois da correção).
- `npx biome check src`: sem erros (antes e depois da correção).
- Nenhuma referência restante aos hooks removidos.
- Não houve teste manual no dispositivo.

## Riscos que continuam

- **Excluir uma entrada de água ainda temporária**: durante a latência da criação, a entrada `optimistic-…` aparece na lista; excluí-la manda um DELETE com id inexistente, o que faz rollback e mostra um toast de erro. A janela é curta; ignorar ids `optimistic-` em `removeEntry` resolveria isso.
- **Início offline com `me` em cache**: o app abre, mas `restoreSession` chama `clearSession()` em qualquer erro que não seja de onboarding incompleto (inclusive falha de rede), e o refetch de `me` no `root-stack` pode trocar a tela por `ErrorIndicator`. Esse comportamento já existia (antes acontecia no splash); agora o usuário vê o app por um instante antes. Com a correção acima, o cache também é apagado nesse caso.
- **Rollbacks concorrentes**: com duas mutações de hidratação simultâneas, o rollback de uma restaura um snapshot que pode não ter o patch da outra. O `invalidate` final corrige a tela.
- **Ativar dieta sem detalhe em cache**: a query da dieta ativa só é alterada se o detalhe daquela dieta estiver em cache; se não estiver, a tela de dieta mostra a antiga até o refetch.
- **Tamanho do cache persistido**: tudo que tem sucesso é persistido, inclusive buscas de alimentos/exercícios e prévias de porções. Se o tamanho crescer, filtrar com `shouldDehydrateQuery`.

## Atualização: riscos resolvidos depois desta revisão

- **Vazamento de dados entre usuários:** a assinatura de `useSession` saiu do `persist.ts`. Agora `localUserDataService.clearOnSessionEnd` (registrado em `use-restore-session.ts`) roda o `clear()` completo quando os tokens somem fora de uma limpeza explícita: cache em memória e persistido, stores e lembretes.
- **Excluir uma entrada de água ainda temporária:** `useHydration.removeEntry` ignora ids `optimistic-`.
- **Início offline com `me` em cache:** `restoreSession` e o refresh do `protectedApi` só encerram a sessão com 401. Falha de rede, timeout e 5xx mantêm a sessão e o cache, e o `root-stack` só mostra a tela de erro quando não há `me` em cache.
- **Rollbacks concorrentes:** o rollback da hidratação aplica a mudança inversa (`insertEntry`/`removeEntry`) em vez de restaurar um snapshot, e o `invalidate` só refaz as queries quando a última mutação de hidratação termina.
- **Tamanho do cache persistido:** buscas de alimentos e exercícios, leituras de código de barras e prévias de porções não são mais persistidas (`isOneOffLookup` em `persist.ts`).

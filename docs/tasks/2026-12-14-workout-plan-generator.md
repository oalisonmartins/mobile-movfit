# Gerador de plano de treino, sugestões e exercícios rejeitados (mobile)

Data: 2026-12-14

## Pedido

1. Ao tocar para criar um plano de treino, gerar automaticamente um plano com base científica, ajustado ao nível de experiência, à frequência na academia e ao objetivo de cada pessoa.
2. Duas pessoas com as mesmas informações nunca devem receber o mesmo plano.
3. O algoritmo deve ser simples e rápido.
4. Mostrar uma tela indicando que o plano está sendo gerado, sem tela em branco ou estática.
5. Depois de gerado, o plano pode ser editado livremente, e cada mudança gera sugestões de exercícios, como no editor de dieta.
6. Cada sugestão tem a opção "rejeitar sugestão", que faz o exercício deixar de ser sugerido. Os exercícios rejeitados ficam salvos para que a pessoa possa gerenciá-los.

Decisões combinadas: tudo roda no app (o catálogo de exercícios é o mock `src/infrastructure/http/api/mocks/exercises.ts`), os exercícios rejeitados ficavam numa store Zustand persistida localmente (depois trocada pela API, ver "Correção dos riscos em aberto"), a unicidade vem de um PRNG com semente formada pelo `userId` mais o horário da geração, e toda ação de "criar plano" passa pela geração.

## Mudanças e motivos

### Geração do plano (requisitos 1, 2 e 3)

- `src/utils/numbers/create-seeded-random.ts` (novo): PRNG determinístico (hash FNV-1a da semente + mulberry32). Motivo: a mesma semente gera sempre o mesmo plano, e sementes diferentes geram planos diferentes, sem depender de `Math.random`.
- `src/constants/workout-generator.ts` (novo): divisão por frequência, músculos de cada tipo de dia, volume semanal por nível, RIR por nível, descanso por tamanho do músculo, deslocamento de repetições por objetivo, limites de séries e tempos da tela de geração.
- `src/utils/workouts/generate-workout-plan/` (novo):
  - `pick-workout-week-days.ts`: escolhe os dias da semana a partir de `availableWeekDays` (ou de todos os dias, se vazio), espalhados ao longo da semana, com no máximo 6 dias.
  - `get-weekly-sets-target.ts`: meta de séries semanais por músculo conforme o nível, com +4 séries para músculos em ênfase, sempre dentro de `WEEKLY_SETS_RANGE` (10–20).
  - `index.ts`: distribui a meta semanal de cada músculo entre os dias em que ele é treinado, corta séries (até o mínimo de 2 por músculo no dia) e depois músculos sem ênfase até a sessão caber no tempo disponível, escolhe os exercícios do catálogo sem os rejeitados (evitando repetir o mesmo exercício na semana enquanto houver opção) e monta os `DayDraft` com séries, repetições, descanso e RIR. Os dias sem treino viram descanso.
  - `index.check.ts`: autoverificação com `console.assert` (mesma semente gera o mesmo plano, usuários diferentes geram planos diferentes, dias respeitados, rejeitados nunca aparecem, volume dentro do intervalo, sessão dentro do tempo, 0 colisões em 500 sementes, e as sugestões pulam rejeitados e só cobrem déficit de volume).

### Tela de geração (requisito 4)

- `src/app/workout/generate.tsx` (novo, container fino), `src/presentation/hooks/screens/use-workout-generation.ts` e `src/presentation/screens/workout-generation/index.tsx` (novos): indicador de carregamento, título, descrição e etapas que se alternam com fade a cada 800 ms ("Analisando seu nível e objetivo…", "Distribuindo o volume semanal…", "Escolhendo os exercícios…"), com `accessibilityLiveRegion` e respeito à redução de movimento. Depois de no mínimo 2,4 s, o hook gera o plano com a semente `${me.id}:${new Date().toISOString()}`, chama `startDraftWorkoutPlan` e faz `router.replace("/workout/editor")`. Se a pessoa sair antes, a geração é cancelada. Em erro de perfil ou preferência, mostra `ErrorState` com nova tentativa.
- `src/presentation/copies/screens/workout-generation.ts` (novo): textos da tela.
- `src/presentation/components/shared/layout/root-stack.tsx`: registra a rota `workout/generate`.
- `use-workout.ts`, `use-workout-plans.ts`, `use-workout-plan.ts`, `use-today.ts` e `use-preferences-overview.ts`: as ações de criar plano apontam para `/workout/generate` em vez de `/workout/editor`. Motivo: toda criação passa pela geração. A edição de um plano existente (`planId`) continua indo direto para o editor.
- `src/presentation/copies/screens/workout.ts`: o estado vazio diz que o app monta o plano e o botão virou "Gerar meu plano".

### Edição com sugestões (requisito 5)

- `src/utils/workouts/suggest-plan-exercises/` (novo): soma as séries semanais por músculo no rascunho inteiro, pega os músculos do dia (ou todos, se o dia está vazio) que estão abaixo da meta, ordena pelo maior déficit proporcional e sugere até 3 exercícios do catálogo que não estão rejeitados nem já estão no dia.
- `src/presentation/hooks/screens/use-workout-plan-day.ts`: calcula as sugestões (na primeira versão, só depois da primeira mudança; hoje, sempre). "Adicionar" cria o exercício com as repetições e o RIR do nível. "Rejeitar" grava o exercício (hoje pela API) e mostra um toast dizendo que dá para desfazer nas preferências.
- `src/presentation/components/screens/workout-plan-day/exercise-suggestions/` (novo, composition pattern `Root`/`Row`) e `src/presentation/screens/workout-plan-day/index.tsx`: bloco de sugestões abaixo de "Adicionar exercício", no mesmo visual das sugestões do editor de dieta (reaproveita `TITLE_ICON_SIZE` e `SUGGESTIONS_ROW_MIN_HEIGHT`).
- `src/presentation/copies/screens/workout-plan-editor.ts`: textos das sugestões.

### Exercícios rejeitados (requisito 6)

- ~~`src/presentation/stores/rejected-exercises/`~~: a store local persistida da primeira versão foi removida. Os rejeitados agora ficam no backend (ver "Correção dos riscos em aberto").
- `src/presentation/hooks/screens/use-preference-editor.ts`, `src/presentation/screens/preference-editor/index.tsx` e `src/presentation/components/screens/preferences/rejected-exercises/` (novo, `Root`/`Row`): na seção de treino das preferências, lista os exercícios rejeitados com o botão "Voltar a sugerir".
- `src/presentation/copies/screens/preferences.ts`: textos da lista.

## Base científica

- **Divisão por frequência**: 1–3 dias corpo inteiro, 4 dias superiores/inferiores, 5 dias superiores/inferiores + empurrar/puxar/pernas, 6 dias empurrar/puxar/pernas duas vezes. Assim cada músculo é treinado pelo menos 2 vezes por semana a partir de 2 dias (Schoenfeld, Ogborn e Krieger, 2016, frequência). Com 7 dias disponíveis, o plano usa 6 e deixa 1 de descanso.
- **Volume**: meta de 10 (iniciante), 14 (intermediário) e 18 (avançado) séries semanais por músculo, +4 para músculos em ênfase, sempre entre 10 e 20 (Schoenfeld, Ogborn e Krieger, 2017, dose-resposta do volume).
- **Intensidade (RIR)**: 3 repetições em reserva para iniciante, 2 para intermediário e 1 para avançado.
- **Repetições**: faixa padrão do nível (10–15, 8–12, 6–10), +2 para perda de gordura e recomposição.
- **Descanso**: 120 s para músculos grandes (peito, costas, quadríceps, posteriores, glúteos) e 75 s para os pequenos.
- **Tempo da sessão**: duração estimada de 40 s por série + descanso, limitada ao `availableTimePerDayInSeconds`. Os multiarticulares de músculos grandes vêm primeiro no dia.

## Unicidade

- A semente é o `userId` mais o horário ISO da geração. Pessoas diferentes, ou a mesma pessoa em momentos diferentes, recebem planos diferentes: a escolha e a ordem dos exercícios, a distribuição do resto de séries entre os dias, as repetições (±1) e o descanso (±15 s) variam pela semente.
- Limite: a unicidade é probabilística e não é garantida pelo servidor. Na autoverificação, 500 sementes geraram 0 planos iguais. Com catálogos muito pequenos (ou quase todo rejeitado) para um perfil, a variação diminui. Isso está registrado no código com um `shortcut:`, com a sugestão de mover para um hash no backend se a regra virar contratual.

## Correções feitas na revisão

- `src/utils/workouts/generate-workout-plan/index.ts:166`: removido o `Math.min(MAX_SETS_PER_EXERCISE, …)` na divisão das séries de cada músculo entre os exercícios. Motivo: quando o catálogo tinha menos exercícios do que o necessário para um músculo (panturrilha tem só 1 no mock), as séries que passavam de 4 eram perdidas. A panturrilha ficava com 8 séries semanais, abaixo do mínimo de 10, em todos os planos de 4 a 7 dias, e os minutos do dia eram calculados com as séries perdidas. Quando há exercícios suficientes, cada um continua com no máximo 4 séries, porque a quantidade de exercícios já é `ceil(séries / 4)`.

## Verificação

- `pnpm typecheck` (`tsc --noEmit`): sem erros.
- `pnpm lint` (`biome check`): 1621 arquivos verificados, sem erros.
- Autoverificação (`node --import …/register.mjs src/utils/workouts/generate-workout-plan/index.check.ts`): "generate-workout-plan checks done { collisions: 0 }" e "suggest-plan-exercises checks done", sem "Assertion failed".
- Varredura temporária (não versionada) de todos os níveis com 1 a 7 dias e 2 h por sessão: depois da correção, todos os músculos ficam com pelo menos 10 séries semanais de 3 a 7 dias, exceto avançado com 3 dias (panturrilha e core com 6), que é limitado pelo tempo da sessão de corpo inteiro. Com 1 e 2 dias o tempo também limita o volume, como esperado. Com 7 dias, o plano usa segunda a sábado.
- Revisão de código:
  - O rascunho gerado não é sobrescrito pelo `use-workout-plan-editor.ts`: `startDraftWorkoutPlan` grava `isStarted: true` e `planId: null`, então `isDraftForThisPlan` é verdadeiro e o efeito do editor não recria um rascunho vazio.
  - O efeito de geração só depende de `goal`, dos dados da preferência, de `me.id`, de `unitSystem` e de `startDraft`. Um refetch durante a espera só reinicia a espera, e o cancelamento impede gerar depois de sair da tela.
  - Um músculo com o catálogo todo rejeitado fica sem exercício, e o dia vira descanso só se ficar sem nenhum exercício. As sugestões ignoram esse músculo.
  - Os rejeitados vêm da API e ficam no cache do TanStack Query, que é limpo no logout.
  - Sem comentários novos além da linha `shortcut:`, sem `.then/.catch` e nomes com "workout".

## O que não foi verificado

- Não houve teste de UI no dispositivo nem com o Maestro, porque nenhum emulador ou aparelho estava conectado. A tela de geração, a transição para o editor, o bloco de sugestões e a lista de rejeitados nas preferências não foram vistos rodando.

## Pontos em aberto

Todos foram resolvidos: o `onBack` saiu do hook, e os demais estão na seção seguinte.

- ~~Os nomes dos dias gerados ficam em `SPLIT_DAY_LABELS`.~~
- ~~Cancelar o editor sem nenhuma mudança descarta o plano sem pedir confirmação, e as sugestões só aparecem depois da primeira mudança.~~
- ~~O `onBack` devolvido por `use-workout-generation.ts` não é usado pela tela.~~
- ~~Os exercícios rejeitados que não estiverem no mock não aparecem na lista das preferências.~~

## Correção dos riscos em aberto

Data: 2026-12-14. Pedido do usuário: corrigir os riscos listados acima. O backend ganhou o módulo de exercícios rejeitados no branch `feat/rejected-exercises` (relatório em `docs/tasks/2026-12-14-rejected-exercises.md` do backend).

### Mudanças e motivos

1. **Confirmação ao cancelar e sugestões desde o início**
   - `src/presentation/hooks/screens/use-workout-plan-editor.ts:232`: `hasUnsavedGeneratedPlan` (plano novo, sem `planId`, com algum exercício). O `onCancel` abre a confirmação de descarte quando o rascunho mudou ou quando há um plano novo com exercícios. Motivo: o plano recém-gerado é o estado inicial do rascunho, então `isDirty` era falso e cancelar descartava o plano sem perguntar.
   - `src/presentation/hooks/screens/use-workout-plan-day.ts`: as sugestões não dependem mais de `isDirty`. Motivo: elas só apareciam depois da primeira mudança.
2. **Volume do avançado com 3 dias**
   - `src/utils/workouts/generate-workout-plan/index.ts:119`: quando a sessão passa do tempo, o corte tira uma série do músculo com mais séries no dia, em vez de cortar o primeiro da lista. Motivo: panturrilha e core ficavam com 6 séries semanais no avançado com 3 dias.
   - `src/utils/workouts/generate-workout-plan/index.check.ts:117`: nova verificação (avançado, 3 dias, 2 h) de que todo músculo fica com pelo menos 10 séries semanais.
3. **Nomes dos dias fora das constantes**
   - `SPLIT_DAY_LABELS` saiu de `src/constants/workout-generator.ts` e foi para `WORKOUT_GENERATION_COPY.splitDays`, em `src/presentation/copies/screens/workout-generation.ts`, tipado com `satisfies Record<SplitDayType, string>`.
   - `generateWorkoutPlan` recebe `dayLabels`. Motivo: texto visível fica nas copies e vai para a tradução junto com elas quando o i18n entrar, e o gerador não depende da camada de apresentação.
4. **Rejeitados sincronizados entre aparelhos**
   - `src/domain/types/rejected-exercise.ts`, `src/infrastructure/http/types/rejected-exercise.ts` e `src/infrastructure/http/services/rejected-exercise/` (novos): `GET /workouts/me/rejected-exercises`, `PUT` e `DELETE /workouts/me/rejected-exercises/:exerciseId`, com o id passado por `encodeURIComponent`.
   - `src/presentation/hooks/data/workout/use-rejected-exercises.ts`, `use-reject-exercise.ts` e `use-restore-exercise.ts` (novos): consulta e mutações otimistas. Cada mutação cancela a consulta, guarda o snapshot, atualiza o cache, faz rollback em erro e invalida a consulta no fim.
   - `src/infrastructure/lib/query/keys.ts`: chave `keys.workouts.rejectedExercises()`.
   - `use-workout-generation.ts`, `use-workout-plan-day.ts` e `use-preference-editor.ts` passaram a usar os hooks. A geração espera os rejeitados carregarem, e um erro nessa consulta mostra o `ErrorState` com nova tentativa. Rejeitar mostra toast de sucesso, e rejeitar ou voltar a sugerir mostram toast de erro.
   - A store local `src/presentation/stores/rejected-exercises/` foi apagada. Motivo: ficava só no aparelho.
   - `docs/API_MAP.md`: as três rotas.
5. **Nomes dos rejeitados vindos da API**
   - O `PUT` envia o nome, que o backend grava e devolve no `GET`. Motivo: a lista das preferências buscava o nome no catálogo mock, então um exercício fora do mock aparecia sem nome.

### Revisão final

- **Dependências do efeito de geração:** `goal`, `preferenceData`, `rejectedExercisesData`, `me.id`, `unitSystem` e `startDraft`. O TanStack Query mantém a mesma referência dos dados quando um refetch traz o mesmo conteúdo (structural sharing), então refetch não cria loop. Se os dados mudarem durante a espera, a espera recomeça. Depois do `router.replace` a tela desmonta e o cleanup cancela.
- **Otimismo:** rejeitar remove um item igual antes de adicionar, sem duplicar. Voltar a sugerir filtra o item. Os dois fazem rollback em erro. As duas rotas são idempotentes no backend, então repetir a ação não gera erro.
- **Store apagada:** nenhuma referência sobrou em `src/`.
- **Estilo:** sem comentários novos além do `shortcut:`, sem `.then/.catch`, sem abreviações e nomes com "workout".
- Nenhuma correção de código foi necessária nesta revisão.

### Verificação

- `pnpm typecheck`: sem erros.
- `pnpm lint`: 1627 arquivos verificados, sem erros.
- Autoverificação do gerador: "generate-workout-plan checks done { collisions: 0 }", "suggest-plan-exercises checks done 1" e "advanced trimming checks done", sem "Assertion failed".

### O que não foi verificado

- Sem teste de UI no dispositivo nem chamada real à API. A migration do backend ainda não foi aplicada em nenhum banco, então as rotas novas respondem erro até o `prisma migrate deploy`. Nesse estado, a tela de geração mostra o `ErrorState`.

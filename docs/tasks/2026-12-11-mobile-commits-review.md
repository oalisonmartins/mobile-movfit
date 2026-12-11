# Revisão dos commits locais do mobile (2026-12-11)

Escopo: os 12 commits de `git log origin/main..HEAD` na `main` do mobile, que serão enviados junto com o PR #48 do backend. A revisão foi só de leitura: nenhum commit, push ou arquivo do repositório foi alterado, exceto este relatório (que não foi adicionado ao stage).

## Verificações gerais

- `origin/main` (2fb1a39) é ancestral de `HEAD`, então o push é fast-forward.
- Árvore de trabalho limpa antes da revisão.
- Todos os commits têm só o assunto, sem corpo nem trailers, com no máximo 72 caracteres e no formato Conventional Commits.
- `tsc --noEmit` passou em cada commit isolado (extraído com `git archive`).
- `pnpm typecheck` e `pnpm exec biome check src` no HEAD passaram sem erros (1496 arquivos).
- Contrato do PR #48: o app usa `POST /onboarding/me` com `measurements` na raiz do corpo, e nenhum código ainda chama `POST /onboarding` nem envia `bodyMeasurement`. O app não lê `GET /onboarding/status` (o guard usa `hasCompletedOnboarding` de `/users/me`) e salva o export como JSON bruto (`unknown`), então o envelope `{ onboardingStatus }` e o `{ formatVersion: 2, exportedAt, data }` não quebram nada.
- As rotas trocadas em `f9203e6` conferem com os controllers do backend (`/activation`, `/archival`, `/health-profiles/me`, `/macro-targets/me`, `/step-counts/me`, `/weight-logs`, `/hydration-entries`, `/hydration-logs/me/:id/entries/:id`, `/nutrition-logs/me/progress`).

## Resultado por commit

| Commit | Assunto | Resultado | Observação |
|---|---|---|---|
| 0dbb401 | refactor(hooks): move query and mutation hooks into hooks/data | PASS | Só renomeações e caminhos de import. |
| 708cb42 | style: adjust blank lines in quick actions and settings service | PASS | Só linhas em branco. |
| 2e43958 | feat(api): add new backend error codes | PASS | Só a lista `ERROR_CODES`. |
| daaca65 | feat(api): fetch every page of the diet, recipe and workout plan lists | PASS | `fetchAllPages` + tipos de paginação, limitado aos 3 serviços. |
| f9203e6 | refactor(api): align service routes with the backend contract | PASS | Rotas e verbos conferem com o backend. |
| 50155ea | feat(onboarding): post to /onboarding/me with measurements at the root | PASS (com ressalva) | Também troca o ternário local de idioma por `languageFromLocale`, que já existia. Com isso, locales que não são `pt` nem `en` passam a enviar `es` em vez de `en`. O backend aceita `es`, então não quebra nada, mas é uma pequena mudança de comportamento que o assunto não menciona. |
| f66a04f | feat(auth): let accounts without a password set one | PASS | Schema, hook, tela, serviço e `User.hasPassword` formam uma única mudança. |
| d1752d8 | fix(auth): limit the signup name to 100 characters | PASS | |
| c93f34a | feat(diet-editor): warn about unrecognized labels in the portion preview | PASS | |
| b454bb7 | feat(progress): replace the all-time measurement range with 1 year | PASS | "1 ano" não envia `from` e depende do padrão do backend, que é de 365 dias (`resolveBoundedDateRange`). |
| 6041688 | chore(query): disable refetch on focus and raise stale time to 1 min | PASS | |
| eef6f9a | docs: update the API map for the backend contract changes | PASS | Documenta todas as mudanças acima. |

## Bloqueios para o push

Nenhum. A única ressalva (a troca de idioma dentro de `50155ea`) não bloqueia. Separar essa troca em outro commit exigiria reescrever o histórico, o que só pode ser feito com autorização explícita.

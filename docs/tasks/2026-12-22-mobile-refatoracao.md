# Padronização do código e organização das telas

## Mudanças e motivos

- As funções nomeadas usam declarações. Os callbacks inline continuam como arrows com blocos e retornos explícitos quando produzem um valor. Os retornos condicionais e os casos de switch também têm blocos.
- Os contratos de props usam interfaces com o nome do componente. Os tipos derivados de hooks seguem o formato `UseNomeReturn`. Tipos de estado de domínio e de stores mantêm seus nomes.
- As telas e os hooks de tela seguem o mesmo agrupamento em `src/presentation/screens` e `src/presentation/hooks/screens`. Cada funcionalidade tem um arquivo de índice. Os hooks de componentes ficam em `src/presentation/hooks/components`. Os contextos continuam junto aos componentes.
- Os hooks e o tema usam exportações nomeadas. As rotas e a configuração do Expo mantêm as exportações padrão exigidas pela integração.
- Os imports de tema, ícones, configurações, tipos de stores, schemas e utilitários apontam para os módulos atuais. O rascunho de perfil usa a entrada do schema para preservar os valores de texto antes da validação.
- A navegação usa `/active-diet`, `/workout-plan` e `/diets/...`. O cadastro inicial usa o registro `onboarding/index` apenas no grupo protegido de quem ainda precisa concluí-lo.
- O início de sessão usa a ação existente `setTokens`. A lista de alimentos retorna as linhas renderizadas. O plano de treino usa a chave de espaçamento existente e o texto do botão usa apenas a variante de tamanho definida nos estilos.

## Verificação

- TypeScript, Biome e verificação de espaços com Git.
- Inspeção da árvore sintática para localizar arrows nomeadas, retornos implícitos e retornos fora de blocos.
- Conferência de 46 registros de navegação contra os arquivos de rota e comparação dos 83 caminhos literais da camada HTTP com o estado inicial.
- Verificações do gerador de treino, sugestões e ajuste de volume executadas em Node com `crypto.randomUUID` no lugar de `expo.uuid.v4` no processo de teste.
- O Expo gerou o bundle JavaScript Android sem bytecode. A verificação não incluiu execução em dispositivo ou simulador.

## Convenção para consultas diretas

- Os 34 hooks de consulta existentes em `hooks/data` passaram a usar `useGet<Nome>` e arquivos `use-get-<nome>.ts`. Os imports usam os nomes novos, inclusive onde havia aliases para distinguir consultas de hooks de tela.
- As consultas ao usuário da sessão, ao fuso horário, às refeições por dieta e aos dias por plano passaram para quatro hooks de dados. A sincronização de localização reutiliza `useGetProfile` com a mesma condição de ativação.
- Os hooks de tela, sincronização, composição de dados e mutação conservaram seus nomes. A inspeção da árvore sintática confirmou que os 38 hooks que executam consultas diretas seguem a convenção. TypeScript e Biome passaram após a mudança.

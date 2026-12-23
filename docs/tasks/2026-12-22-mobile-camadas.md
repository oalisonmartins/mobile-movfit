# Organização das camadas do aplicativo

## Dependências permitidas

Cada camada pode importar seus próprios módulos. A tabela lista as outras camadas que ela pode importar diretamente.

| Camada | Pode importar |
| --- | --- |
| `shared` | Nenhuma outra camada |
| `domain` | `shared` |
| `application` | `domain`, `infrastructure`, `shared` |
| `infrastructure` | `shared` |
| `presentation` | `application`, `shared` |
| `app` | `presentation`, `shared` |

## Onde colocar o código

- Cada camada mantém as pastas de que precisa, como `constants`, `helpers` e `hooks`. Por exemplo, os canais de notificação ficam na infraestrutura e os destinos de navegação ficam na apresentação.
- Os componentes reutilizáveis ficam em `shared/components`. A apresentação fornece os formatadores dos gráficos e mantém componentes que coordenam dados ou navegação, como `FoodSheet` e `TabBar`.
- As consultas diretas ficam em `application/hooks/data` e usam o prefixo `useGet`. Os hooks que coordenam telas e componentes ficam em `presentation/hooks`.
- Os controllers em `application/controllers` recebem os casos de uso pelo construtor. Cada módulo instancia as dependências da sua funcionalidade. A aplicação acessa regras locais por meio dos casos de uso e adaptadores de domínio.
- Os casos de uso em `application/usecases` recebem interfaces de `shared/contracts/repositories`. Cada caso declara os métodos que consome com `Pick`, o que permite injetar implementações de teste pequenas.
- Os repositórios em `infrastructure/http/repositories` implementam os contratos e convertem as respostas da API. Os DTOs ficam em `infrastructure/http/types`. A assinatura mantém a implementação simulada preexistente.

## Exemplo de consulta

`useGetDiet` define a chave da consulta e quando ela fica ativa. O hook chama `dietController.getDiet(dietId)`. O controller executa `GetDietUseCase`, que recebe o método `getDiet` de `DietRepository`. A implementação `HttpDietRepository` faz a requisição e converte a data recebida antes de devolver a dieta.

## Mudanças nos fluxos

- O controller de sessão coordena a recuperação de dados locais e do usuário. O cliente autenticado recebe acesso aos tokens por interface para manter a infraestrutura independente das stores.
- Os controllers coordenam a limpeza após exclusão da conta, as alterações de senha, a sincronização de treinos e localização, a consulta por código de barras e a retomada de lotes de alimentação. Os hooks mantêm os efeitos, as assinaturas do React, as atualizações otimistas e a interação com a tela.
- O arquivo `index.ts` configura o Unistyles, registra o tratamento de notificações em segundo plano e inicia o Expo Router. O armazenamento é importado diretamente na criação das stores. A inicialização dispensa um registro global de dependências.

## Verificação

A revisão verificou os imports e as reexportações com caminhos literais. Conferiu também se os hooks e casos de uso da aplicação acessavam a infraestrutura diretamente e se a apresentação ou os hooks contornavam os controllers. A análise estática não cobre caminhos calculados em tempo de execução.

A migração cobriu as 87 operações anteriores. A conferência dos métodos, caminhos e clientes HTTP preservou as 81 combinações distintas. As leituras repetidas de `/users/me` e `/nutrition-entries/me` passaram a compartilhar métodos de repositório.

Os testes locais com dependências simuladas cobriram consulta por código de barras, intervalo de datas, retomada de lançamentos parciais, login, logout offline e ordem da sincronização dos treinos. Também foram conferidos os 38 hooks de consulta, os 46 registros de navegação e as verificações do gerador de treino. A validação incluiu TypeScript, Biome e exportação dos bundles JavaScript para Android e iOS, sem execução em aparelho ou simulador.

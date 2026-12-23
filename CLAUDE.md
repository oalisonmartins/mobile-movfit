# Movfit Mobile

## Sobre o projeto

Este é o front-end mobile do **Movfit**, um aplicativo para o nicho fitness que pretende revolucionar o meio dos aplicativos da área.

A proposta é ser um aplicativo **simples, intuitivo e completo**, reunindo as funcionalidades de que uma pessoa do mundo fitness pode precisar em um só lugar, sem a complexidade de alternar entre vários apps.

## Funcionalidades

Panorama das áreas do app, refletidas nas rotas em `src/app`:

- **Autenticação**: cadastro, login e recuperação de senha.
- **Onboarding**: configuração inicial do perfil do usuário.
- **Dashboard**: visão geral do dia e do progresso.
- **Treinos**: criação, execução e histórico de treinos, além de sequência (streak) de treinos.
- **Dieta**: registro de refeições e alimentos.
- **Hidratação**: acompanhamento do consumo de água.
- **Peso e medidas corporais**: evolução física ao longo do tempo.
- **Notificações**: avisos ao usuário.
- **Configurações**: preferências, assinatura e opções gerais do app.

## Idiomas

O aplicativo suporta múltiplos idiomas. Inicialmente: **Português**, **Inglês** e **Espanhol**.

## Plataformas

Aplicativo **Expo** (React Native) voltado para **iOS** e **Android**, com suporte a web via `react-native-web`.

## Stack

A stack do projeto é moderna e tipada de ponta a ponta (TypeScript).

- **Back-end** (repositório separado): NestJS, Fastify (adapter), Prisma ORM, PostgreSQL
- **Front-end** (este repositório):
  - **Base**: React Native, Expo, Expo Router (rotas baseadas em arquivos)
  - **Dados e requisições**: Axios, TanStack Query
  - **Estado global**: Zustand
  - **Formulários e validação**: React Hook Form, Zod
  - **Animações e gestos**: Reanimated, Gesture Handler
  - **Ferramentas**: pnpm, Biome (lint e formatação), TypeScript

Entre outras bibliotecas auxiliares.

## Estrutura do projeto

O código em `src/` está organizado por camada. Dentro de cada camada, agrupe os arquivos por funcionalidade quando houver várias telas, hooks ou operações relacionadas.

| Camada | Responsabilidade |
| --- | --- |
| `app/` | Rotas e layouts do Expo Router. Inclui os grupos `(auth)` e `(panel)` e caminhos como `onboarding/` e `workout/`. |
| `presentation/` | Telas, navegação, formulários, textos da interface e componentes integrados aos dados do aplicativo. |
| `application/` | Controllers, casos de uso, adaptadores de domínio, hooks de dados, cache, stores e coordenação de sincronizações. |
| `domain/` | Regras de negócio, cálculos, constantes, enums e tipos específicos do domínio. |
| `infrastructure/` | Repositórios HTTP, configuração do Axios, armazenamento, notificações e integração com o dispositivo. |
| `shared/` | Contratos de repositórios, tipos comuns, tema, componentes e hooks reutilizáveis independentes das demais camadas. |

Cada camada mantém suas próprias pastas de `constants/`, `helpers/`, `hooks/` e `types/` conforme necessário. Use `helpers/` para funções auxiliares. Reserve `shared/` para código comum a várias funcionalidades ou camadas.

### Telas e componentes

- Organize as telas em `presentation/screens/` e seus hooks em `presentation/hooks/screens/`, mantendo o mesmo agrupamento por funcionalidade. Os hooks de componentes ficam em `presentation/hooks/components/`.
- Coloque componentes reutilizáveis em `shared/components/`. Mantenha a integração com navegação, consultas e stores em `presentation/components/`.
- Use `presentation/stores/` para o estado da interface e `application/stores/` para o estado da aplicação, como sessão e histórico de treinos.

### Consultas e operações

Os hooks de `application/hooks/data/` gerenciam o ciclo de vida das consultas e mutações do TanStack Query. Use o prefixo `useGet` apenas nos hooks que executam consultas diretamente. As chaves de consulta e as atualizações otimistas ficam em `application/lib/query/`.

Mesmo nas consultas simples, o hook chama um controller de `application/controllers/`. O controller coordena os casos de uso de `application/usecases/`. Cada caso de uso que acessa um repositório recebe pelo construtor os métodos necessários da interface definida em `shared/contracts/repositories/`.

Por exemplo, `useGetDiet` chama `dietController.getDiet`, que executa `GetDietUseCase`. O módulo do controller injeta `HttpDietRepository` como implementação de `DietRepository`. Os repositórios, DTOs e conversores ficam em `infrastructure/http/repositories/`, `infrastructure/http/types/` e `infrastructure/http/mappers/`, respectivamente.

A apresentação e a infraestrutura não importam uma à outra nem acessam o domínio diretamente. A aplicação expõe as regras de negócio por meio de casos de uso e adaptadores em `application/adapters/`.

Consulte o [mapa de endpoints da API](docs/API_MAP.md).

## Comandos principais

- `pnpm start`: inicia o servidor de desenvolvimento do Expo
- `pnpm android` / `pnpm ios` / `pnpm web`: inicia o app na plataforma escolhida
- `pnpm lint`: verifica o código com Biome
- `pnpm typecheck`: verifica os tipos com TypeScript

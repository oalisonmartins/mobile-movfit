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

Visão geral das pastas principais dentro de `src/`:

| Pasta | Conteúdo |
| --- | --- |
| `app/` | Telas e rotas (Expo Router), organizadas em grupos como `(auth)`, `(onboarding)` e `(panel)` |
| `components/` | Componentes de UI reutilizáveis |
| `api/` | Tratamento de erros e mocks da API |
| `hooks/` | Hooks personalizados, incluindo `queries` e `mutations` |
| `stores/` | Stores globais (Zustand), como sessão, tema e preferências |
| `schemas/` | Schemas de validação (Zod) |
| `contexts/` | Contextos React |
| `lib/` | Configuração de bibliotecas (Axios, TanStack Query) |
| `constants/`, `enums/`, `types/`, `utils/` | Constantes, enums, tipos e funções utilitárias |

Documentação complementar em `docs/` (ex.: `API_MAP.md`, com o mapa dos endpoints da API).

## Comandos principais

- `pnpm start`: inicia o servidor de desenvolvimento do Expo
- `pnpm android` / `pnpm ios` / `pnpm web`: inicia o app na plataforma escolhida
- `pnpm lint`: verifica o código com Biome
- `pnpm typecheck`: verifica os tipos com TypeScript

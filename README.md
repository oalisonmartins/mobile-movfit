# Movfit Mobile

App de acompanhamento fitness (dieta, treino, hidratação, peso e medidas) em React Native + Expo.

**Stack:** Expo SDK 57 · expo-router · TypeScript strict · TanStack Query · axios · zustand · react-hook-form + zod · react-native-svg · sonner-native · Biome.

## Setup

```bash
pnpm install
cp .env.example .env   # ajuste EXPO_PUBLIC_API_URL
pnpm start             # Expo dev server (a / i / w)
```

Algumas libs têm código nativo (secure-store, haptics, notifications, blur…). No Expo Go do SDK 57 elas já estão incluídas; para build próprio use `npx expo run:android` / `npx expo run:ios` ou EAS.

### Scripts

| Script | O que faz |
|---|---|
| `pnpm start` / `android` / `ios` / `web` | Dev server |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm lint` / `pnpm lint:fix` | `biome check` (lint + format + imports) |
| `pnpm format` | `biome format --write` |

## Variáveis de ambiente

| Variável | Exemplo | Descrição |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | `http://192.168.0.10:4949/v1` | URL do backend **com** o prefixo `/v1` |

### Apontando para o backend local

O backend (`../backend`, NestJS) roda na porta **4949**.

- **Emulador Android:** `EXPO_PUBLIC_API_URL=http://10.0.2.2:4949/v1`
- **Simulador iOS / web:** `EXPO_PUBLIC_API_URL=http://localhost:4949/v1`
- **Celular físico:** `EXPO_PUBLIC_API_URL=http://<IP-da-máquina>:4949/v1`. Atenção: o backend hoje faz `app.listen(PORT)` sem host, então só aceita conexões locais. Para o celular alcançá-lo, ele precisa escutar em `0.0.0.0` (`app.listen(PORT, "0.0.0.0")` em `backend/src/main.ts`).

Para o web (Expo Web), adicione a origem do Expo ao CORS do backend (`FRONTEND_URL`).

## Estrutura

```
src/
  app/                 rotas (expo-router)
    (auth)/            login, signup, forgot-password
    (onboarding)/      wizard (perfil → dieta → treino → medidas → resumo → pronto)
    (tabs)/            dashboard, dieta, treino, hidratação + telas do "Mais" (peso, medidas,
                       preferências, assinatura, configurações) — todas com a dock
    dieta/nova, treino/novo, treino/executar   telas internas (sem dock, BackHeader)
  api/                 client (auth/refresh/erros), types, keys, um arquivo por domínio com os hooks
    mocks/             dados para os TODO(api)
  components/          design system (Button, Panel, Inputs, Charts, Dock, BottomSheet…) e componentes de domínio
  lib/                 formatação pt-BR/fuso, labels, options, validação zod, helpers
  stores/              zustand: tema, sessão, preferências locais, notificações, treino em andamento
  theme/               theme.ts (design system) + ThemeProvider (light/dark/system, reduce motion)
docs/API_MAP.md        mapa completo endpoint ↔ tela
```

Convenções:
- Telas nunca chamam a API direto, só hooks de `src/api/*`.
- Nenhuma cor/tamanho/raio fixo nas telas: tudo vem de `useTheme()` (`src/theme/theme.ts`).
- Dialogs são sempre `BottomSheet` / `ConfirmSheet`.
- O guard de rotas fica em `src/app/_layout.tsx` (`Stack.Protected`): sem token → auth; onboarding incompleto → onboarding; senão → tabs.

## API (resumo)

Detalhes em [`docs/API_MAP.md`](docs/API_MAP.md).

- Auth com JWT (access + refresh) no SecureStore, refresh automático no 401 `EXPIRED_JSON_WEB_TOKEN`.
- Onboarding enviado de uma vez (`POST /onboarding`); metas da tela "Pronto" vêm de `/me/nutrition-logs/progress` e `/me/hydration-log/progress`.
- Hidratação com atualização otimista; "remover" usa `PATCH` com 0 ml + "Desfazer" no toast.
- Notificações em tempo real via SSE (`/notification/stream`).

### TODO(api) pendentes

Streak e histórico de treinos (salvos no aparelho), assinatura/checkout, esqueci a senha, troca de senha, excluir conta, exportar dados, preferências de notificação, lista de notificações/marcar como lida, push token, DELETE de hidratação/peso, geração automática de plano (o app sugere um plano a partir das preferências) e PATCH da preferência de treino.

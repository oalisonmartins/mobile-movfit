import AsyncStorage from "@react-native-async-storage/async-storage"
import { authTokensKeys } from "@/constants/auth/tokens-keys"
import { protectedApi } from "@/lib/axios/protected-api"
import { publicApi } from "@/lib/axios/public-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { useSession } from "@/stores/session"
import { Tokens } from "@/stores/session/types"
import { User } from "@/types/user"
import { isIncompleteOnboardingError } from "@/utils/api/is-incomplete-onboarding-error"
import { toApiError } from "@/utils/api/to-api-error"

export const sessionService = {
  startSession: async (tokens: Tokens) => {
    await Promise.all([
      AsyncStorage.setItem(authTokensKeys.accessToken, tokens.accessToken),
      AsyncStorage.setItem(authTokensKeys.refreshToken, tokens.refreshToken),
    ])

    try {
      const {
        data: { user: me },
      } = await publicApi.get<{ user: User }>("/users/me", {
        headers: { Authorization: `Bearer ${tokens.accessToken}` },
      })

      queryClient.setQueryData(keys.users.me(), me)
      useSession.getState().actions.setSession({ tokens })
    } catch {
      useSession.getState().actions.setTokens(tokens)
    }
  },
  restoreSession: async () => {
    const {
      state: { tokens },
      actions: { clearSession },
    } = useSession.getState()

    if (!tokens) return

    try {
      const {
        data: { user: me },
      } = await protectedApi.get<{ user: User }>("/users/me")

      queryClient.setQueryData(keys.users.me(), me)
    } catch (err) {
      if (!isIncompleteOnboardingError(toApiError(err))) {
        clearSession()
      }
    }
  },
}

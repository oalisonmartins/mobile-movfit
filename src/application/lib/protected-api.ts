import { useSession } from "@/application/stores/session"
import { createProtectedApi } from "@/infrastructure/lib/axios/protected-api"

export const protectedApi = createProtectedApi({
  getTokens() {
    return useSession.getState().state.tokens
  },
  setTokens(tokens) {
    useSession.getState().actions.setTokens(tokens)
  },
  clearSession() {
    useSession.getState().actions.clearSession()
  },
})

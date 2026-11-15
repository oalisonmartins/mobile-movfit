import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { Tokens, useSession } from "@/stores/session"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  currentPassword: string
  newPassword: string
}

/**
 * A troca de senha revoga todos os tokens anteriores (inclusive os desta sessão),
 * então o novo par devolvido pelo backend precisa substituir o atual.
 */
export const useChangePassword = () => {
  const setTokens = useSession(state => state.setTokens)

  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        const { data } = await protectedApi.patch<Tokens>("/auth/change-password", input)

        return data
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: setTokens,
  })
}

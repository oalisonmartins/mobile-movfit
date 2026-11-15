import { useMutation } from "@tanstack/react-query"
import { publicApi } from "@/lib/axios/public-api"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  token: string
  newPassword: string
}

export const useResetPassword = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        await publicApi.post<void>("/auth/reset-password", input)
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}

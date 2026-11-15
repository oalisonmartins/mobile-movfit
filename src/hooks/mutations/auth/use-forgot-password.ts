import { useMutation } from "@tanstack/react-query"
import { publicApi } from "@/lib/axios/public-api"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  email: string
}

/** O backend sempre responde 204, exista ou não uma conta com o e-mail informado. */
export const useForgotPassword = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        await publicApi.post<void>("/auth/forgot-password", input)
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}

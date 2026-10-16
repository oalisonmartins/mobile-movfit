import { useMutation } from "@tanstack/react-query"
import { mockDelay } from "@/api/mocks"

interface Input {
  email: string
}

// TODO: não existe endpoint de recuperação de senha
export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (_input: Input) => mockDelay(null),
  })
}

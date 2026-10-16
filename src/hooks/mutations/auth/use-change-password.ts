import { useMutation } from "@tanstack/react-query"
import { mockDelay } from "@/api/mocks"

interface Input {
  currentPassword: string
  newPassword: string
}

// TODO: não existe endpoint de troca de senha
export const useChangePassword = () => {
  return useMutation({
    mutationFn: (_input: Input) => mockDelay(null),
  })
}

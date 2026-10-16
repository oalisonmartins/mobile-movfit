import { useMutation } from "@tanstack/react-query"
import { mockDelay } from "@/api/mocks"
import { useSession } from "@/stores/session"

// TODO: não existe endpoint de exclusão de conta
export const useDeleteAccount = () => {
  const clearSession = useSession(state => state.clearSession)

  return useMutation({
    mutationFn: () => mockDelay(null),
    onSuccess: clearSession,
  })
}

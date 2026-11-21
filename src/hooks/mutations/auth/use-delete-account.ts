import { useMutation } from "@tanstack/react-query"
import { settingsService } from "@/services/settings-service"
import { useSession } from "@/stores/session"

export const useDeleteAccount = () => {
  const clearSession = useSession(state => state.clearSession)

  return useMutation({
    mutationFn: settingsService.deleteAccount,
    onSuccess: clearSession,
  })
}

import { useMutation } from "@tanstack/react-query"
import { localUserDataService } from "@/services/local-user-data-service"
import { settingsService } from "@/services/settings-service"

export const useDeleteAccount = () => {
  return useMutation({
    mutationFn: settingsService.deleteAccount,
    onSuccess: localUserDataService.clear,
  })
}

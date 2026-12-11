import { useMutation } from "@tanstack/react-query"
import { settingsService } from "@/services/settings-service"

export const useExportData = () => {
  return useMutation({
    mutationFn: settingsService.exportData,
  })
}

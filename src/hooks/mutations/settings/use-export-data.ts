import { useMutation } from "@tanstack/react-query"
import { mockDelay } from "@/api/mocks"

const EXPORT_MOCK_DELAY_IN_MS = 800

// TODO: não há endpoint de exportação de dados
export const useExportData = () => {
  return useMutation({
    mutationFn: () => mockDelay(null, EXPORT_MOCK_DELAY_IN_MS),
  })
}

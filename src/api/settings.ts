import { useMutation } from "@tanstack/react-query"

import { mockDelay } from "./mocks"

// TODO(api): não há endpoint de exportação de dados
export const useExportData = () => useMutation({ mutationFn: () => mockDelay(null, 800) })

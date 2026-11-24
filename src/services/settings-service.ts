import { File, Paths } from "expo-file-system"
import * as Sharing from "expo-sharing"
import { mockDelay, subscriptionMock } from "@/api/mocks"
import { protectedApi } from "@/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

const EXPORT_FILE_NAME = "movfit-dados.json"
const EXPORT_MIME_TYPE = "application/json"
const EXPORT_INDENTATION = 2

interface ExportDataInput {
  dialogTitle: string
}

const fetchExport = async () => {
  try {
    const { data } = await protectedApi.get<unknown>("/users/me/export")

    return data
  } catch (error) {
    throw toApiError(error)
  }
}

export const settingsService = {
  // TODO: não há assinatura/checkout no backend (dados mockados)
  getSubscription: () => mockDelay(subscriptionMock),

  exportData: async ({ dialogTitle }: ExportDataInput) => {
    const data = await fetchExport()
    const file = new File(Paths.cache, EXPORT_FILE_NAME)

    file.create({ overwrite: true })
    await file.write(JSON.stringify(data, null, EXPORT_INDENTATION))

    await Sharing.shareAsync(file.uri, {
      mimeType: EXPORT_MIME_TYPE,
      UTI: "public.json",
      dialogTitle,
    })
  },

  deleteAccount: async () => {
    try {
      await protectedApi.delete("/users/me")
    } catch (error) {
      throw toApiError(error)
    }
  },
}

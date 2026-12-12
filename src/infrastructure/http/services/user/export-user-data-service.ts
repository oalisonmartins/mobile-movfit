import { File, Paths } from "expo-file-system"
import * as Sharing from "expo-sharing"
import type { ExportUserDataInput } from "@/infrastructure/http/types/user"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

const EXPORT_FILE_NAME = "movfit-dados.json"
const EXPORT_MIME_TYPE = "application/json"
const EXPORT_UNIFORM_TYPE_IDENTIFIER = "public.json"
const EXPORT_INDENTATION = 2

export class ExportUserDataService {
  async execute({ dialogTitle }: ExportUserDataInput): Promise<void> {
    const data = await this.fetchExport()
    const file = new File(Paths.cache, EXPORT_FILE_NAME)

    file.create({ overwrite: true })
    await file.write(JSON.stringify(data, null, EXPORT_INDENTATION))

    await Sharing.shareAsync(file.uri, {
      mimeType: EXPORT_MIME_TYPE,
      UTI: EXPORT_UNIFORM_TYPE_IDENTIFIER,
      dialogTitle,
    })
  }

  private async fetchExport(): Promise<unknown> {
    try {
      const { data } = await protectedApi.get<unknown>("/users/me/export")

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }
}

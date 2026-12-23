import type { AxiosInstance } from "axios"
import { File, Paths } from "expo-file-system"
import * as Sharing from "expo-sharing"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type { UserResponse } from "@/infrastructure/http/types/user"
import { publicApi } from "@/infrastructure/lib/axios/public-api"
import type { ExportUserDataInput } from "@/shared/contracts/inputs/user"
import type { UserRepository } from "@/shared/contracts/repositories/user-repository"
import type { User } from "@/shared/contracts/user"

const EXPORT_FILE_NAME = "movfit-dados.json"
const EXPORT_MIME_TYPE = "application/json"
const EXPORT_UNIFORM_TYPE_IDENTIFIER = "public.json"
const EXPORT_INDENTATION = 2

export class HttpUserRepository implements UserRepository {
  constructor(private readonly api: AxiosInstance) {}

  async deleteAccount(): Promise<void> {
    try {
      await this.api.delete<void>("/users/me")
    } catch (error) {
      throw toApiError(error)
    }
  }

  async exportUserData({ dialogTitle }: ExportUserDataInput): Promise<void> {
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
      const { data } = await this.api.get<unknown>("/users/me/export")

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getMe(): Promise<User> {
    try {
      const {
        data: { user },
      } = await this.api.get<UserResponse>("/users/me")

      return user
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getMeWithToken(accessToken: string): Promise<User> {
    try {
      const {
        data: { user },
      } = await publicApi.get<UserResponse>("/users/me", {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      return user
    } catch (error) {
      throw toApiError(error)
    }
  }
}

import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type { ProfileResponse } from "@/infrastructure/http/types/profile"
import type { ApproximateLocation } from "@/shared/contracts/location"
import type { Profile, UpdateProfileInput } from "@/shared/contracts/profile"
import type { ProfileRepository } from "@/shared/contracts/repositories/profile-repository"

export class HttpProfileRepository implements ProfileRepository {
  constructor(private readonly api: AxiosInstance) {}

  async deleteLocation(): Promise<void> {
    try {
      await this.api.delete<void>("/profiles/me/location")
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getProfile(): Promise<Profile> {
    try {
      const {
        data: { profile },
      } = await this.api.get<ProfileResponse>("/profiles/me")

      return profile
    } catch (error) {
      throw toApiError(error)
    }
  }

  async updateLocation(location: ApproximateLocation): Promise<void> {
    try {
      await this.api.put<void>("/profiles/me/location", location)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async updateProfile(input: UpdateProfileInput): Promise<Profile> {
    try {
      const {
        data: { profile },
      } = await this.api.patch<ProfileResponse>("/profiles/me", input)

      return profile
    } catch (error) {
      throw toApiError(error)
    }
  }
}

import { protectedApi } from "@/lib/axios/protected-api"
import type { UpdateDietPreferenceInput } from "@/types/diet"
import type { Profile, UpdateProfileInput } from "@/types/profile"
import type { User } from "@/types/user"
import { toApiError } from "@/utils/to-api-error"

interface UserResponse {
  user: User
}

interface ProfileResponse {
  profile: Profile
}

interface SavePreferencesInput {
  profile: UpdateProfileInput
  dietPreference: UpdateDietPreferenceInput
}

const updateProfile = async (input: UpdateProfileInput) => {
  try {
    const {
      data: { profile },
    } = await protectedApi.patch<ProfileResponse>("/profiles/me", input)

    return profile
  } catch (error) {
    throw toApiError(error)
  }
}

const updateDietPreference = async (input: UpdateDietPreferenceInput) => {
  try {
    await protectedApi.patch<void>("/diet-preferences/me", input)
  } catch (error) {
    throw toApiError(error)
  }
}

export const profileService = {
  getMe: async () => {
    try {
      const {
        data: { user },
      } = await protectedApi.get<UserResponse>("/users/me")

      return user
    } catch (error) {
      throw toApiError(error)
    }
  },

  getProfile: async () => {
    try {
      const {
        data: { profile },
      } = await protectedApi.get<ProfileResponse>("/profiles/me")

      return profile
    } catch (error) {
      throw toApiError(error)
    }
  },

  updateProfile,

  updateDietPreference,

  savePreferences: async (input: SavePreferencesInput) => {
    await updateProfile(input.profile)
    await updateDietPreference(input.dietPreference)
  },
}

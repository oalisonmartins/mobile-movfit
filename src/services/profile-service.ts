import { protectedApi } from "@/lib/axios/protected-api"
import type { UpdateDietPreferenceInput } from "@/types/diet"
import type { ApproximateLocation } from "@/types/location"
import type { Profile, UpdateProfileInput } from "@/types/profile"
import type { User } from "@/types/user"
import { toApiError } from "@/utils/api/to-api-error"

interface UserResponse {
  user: User
}

interface ProfileResponse {
  profile: Profile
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

const updateLocation = async (location: ApproximateLocation) => {
  try {
    await protectedApi.put<void>("/profiles/me/location", location)
  } catch (error) {
    throw toApiError(error)
  }
}

const deleteLocation = async () => {
  try {
    await protectedApi.delete<void>("/profiles/me/location")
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

  updateLocation,

  deleteLocation,
}

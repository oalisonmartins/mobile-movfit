import { ApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { CreateBodyMeasurementLogInput } from "@/types/body-measurement"
import { CreateDietPreferenceInput } from "@/types/diet"
import { CreateProfileInput } from "@/types/profile"
import { User } from "@/types/user"
import { CreateWorkoutPreferenceInput } from "@/types/workout"
import { toApiError } from "@/utils/api/to-api-error"

export interface CompleteOnboardingInput {
  profile: CreateProfileInput
  dietPreference: CreateDietPreferenceInput
  workoutPreference: CreateWorkoutPreferenceInput
  bodyMeasurement?: Pick<CreateBodyMeasurementLogInput, "measurements">
}

export const onboardingService = {
  completeOnboarding: async (input: CompleteOnboardingInput) => {
    try {
      await protectedApi.post<void>("/onboarding", input)
    } catch (err) {
      const error = toApiError(err)

      if (
        error instanceof ApiError &&
        error.code === "ONBOARDING_ALREADY_COMPLETED"
      ) {
        return
      }

      throw error
    }
  },
  finishOnboarding: async () => {
    try {
      const {
        data: { user },
      } = await protectedApi.get<{ user: User }>("/users/me")

      queryClient.setQueryData(keys.users.me(), user)
      return user
    } catch (err) {
      throw toApiError(err)
    }
  },
}

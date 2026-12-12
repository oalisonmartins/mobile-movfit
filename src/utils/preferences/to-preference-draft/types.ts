import { DietPreference } from "@/domain/types/diet"
import { Profile } from "@/domain/types/profile"
import { WorkoutPreference } from "@/domain/types/workout"

export type ToPreferenceDraftInput = {
  profile: Profile
  dietPreference: DietPreference
  workoutPreference?: WorkoutPreference
}

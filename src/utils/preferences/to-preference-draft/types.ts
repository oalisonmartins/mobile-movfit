import { DietPreference } from "@/types/diet"
import { Profile } from "@/types/profile"
import { WorkoutPreference } from "@/types/workout"

export type ToPreferenceDraftInput = {
  profile: Profile
  dietPreference: DietPreference
  workoutPreference?: WorkoutPreference
}

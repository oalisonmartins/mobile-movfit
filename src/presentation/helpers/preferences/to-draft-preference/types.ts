import { DietPreference } from "@/shared/contracts/diet"
import { Profile } from "@/shared/contracts/profile"
import { WorkoutPreference } from "@/shared/contracts/workout"

export type ToPreferenceDraftInput = {
  profile: Profile
  dietPreference: DietPreference
  workoutPreference?: WorkoutPreference
}

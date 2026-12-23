import type { ApproximateLocation } from "@/shared/types/location"
import type { Profile, UpdateProfileInput } from "@/shared/types/profile"

export interface ProfileRepository {
  deleteLocation(): Promise<void>
  getProfile(): Promise<Profile>
  updateLocation(location: ApproximateLocation): Promise<void>
  updateProfile(input: UpdateProfileInput): Promise<Profile>
}

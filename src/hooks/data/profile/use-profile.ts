import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { profileService } from "@/services/profile-service"

export const useProfile = (userId: string) => {
  return useQuery({
    queryKey: keys.users.profile(userId),
    queryFn: profileService.getProfile,
  })
}

import { useQuery } from "@tanstack/react-query"
import { GetProfileService } from "@/infrastructure/http/services/profile/get-profile-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useProfile = (userId: string) => {
  return useQuery({
    queryKey: keys.users.profile(userId),
    queryFn: () => new GetProfileService().execute(),
  })
}

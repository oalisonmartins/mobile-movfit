import { useQuery } from "@tanstack/react-query"
import { profileController } from "@/application/controllers/profile-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetProfile(userId: string, enabled = true) {
  return useQuery({
    queryKey: keys.users.profile(userId),
    enabled,
    queryFn: () => {
      return profileController.getProfile()
    },
  })
}

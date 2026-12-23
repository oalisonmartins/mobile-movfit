import { useQuery } from "@tanstack/react-query"
import { healthProfileController } from "@/application/controllers/health-profile-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetHealthProfile() {
  return useQuery({
    queryKey: keys.healthProfile.me(),
    queryFn: () => {
      return healthProfileController.getHealthProfile()
    },
  })
}

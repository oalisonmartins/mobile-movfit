import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { healthProfileService } from "@/services/health-profile-service"

export const useHealthProfile = () =>
  useQuery({
    queryKey: keys.healthProfile.me(),
    queryFn: healthProfileService.getMine,
  })

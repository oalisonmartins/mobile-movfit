import { useQuery } from "@tanstack/react-query"
import { GetHealthProfileService } from "@/infrastructure/http/services/health-profile/get-health-profile-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useHealthProfile = () =>
  useQuery({
    queryKey: keys.healthProfile.me(),
    queryFn: () => new GetHealthProfileService().execute(),
  })

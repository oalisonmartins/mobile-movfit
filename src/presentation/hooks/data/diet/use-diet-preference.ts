import { useQuery } from "@tanstack/react-query"
import { GetDietPreferenceService } from "@/infrastructure/http/services/diet/get-diet-preference-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useDietPreference = () =>
  useQuery({
    queryKey: keys.diets.preference(),
    queryFn: () => new GetDietPreferenceService().execute(),
  })

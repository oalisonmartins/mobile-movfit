import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { dietService } from "@/services/diet-service"

export const useDietPreference = () =>
  useQuery({
    queryKey: keys.diets.preference(),
    queryFn: dietService.getPreference,
  })

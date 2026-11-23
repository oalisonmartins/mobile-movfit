import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { macroTargetService } from "@/services/macro-target-service"

export const useMacroTarget = (enabled = true) =>
  useQuery({
    queryKey: keys.macroTarget.me(),
    queryFn: macroTargetService.getMine,
    enabled,
  })

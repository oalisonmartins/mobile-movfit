import { useQuery } from "@tanstack/react-query"
import { GetMacroTargetService } from "@/infrastructure/http/services/macro-target/get-macro-target-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useMacroTarget = (enabled = true) =>
  useQuery({
    queryKey: keys.macroTarget.me(),
    queryFn: () => new GetMacroTargetService().execute(),
    enabled,
  })

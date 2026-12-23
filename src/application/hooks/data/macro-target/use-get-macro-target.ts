import { useQuery } from "@tanstack/react-query"
import { macroTargetController } from "@/application/controllers/macro-target-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetMacroTarget(enabled = true) {
  return useQuery({
    queryKey: keys.macroTarget.me(),
    queryFn: () => {
      return macroTargetController.getMacroTarget()
    },
    enabled,
  })
}

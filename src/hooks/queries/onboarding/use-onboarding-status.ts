import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { OnboardingStatus } from "@/types/onboarding"
import { toApiError } from "@/utils/to-api-error"

export const useOnboardingStatus = (enabled: boolean) => {
  return useQuery({
    queryKey: keys.onboarding.status(),
    queryFn: async () => {
      try {
        const { data: onboardingStatus } = await protectedApi.get<OnboardingStatus>("/onboarding/status")

        return onboardingStatus
      } catch (err) {
        throw toApiError(err)
      }
    },
    enabled,
    staleTime: Number.POSITIVE_INFINITY,
  })
}

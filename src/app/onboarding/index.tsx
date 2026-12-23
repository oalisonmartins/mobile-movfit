import { useOnboarding } from "@/presentation/hooks/screens/onboarding"
import { OnboardingScreen } from "@/presentation/screens/onboarding/onboarding"

export default function OnboardingContainer() {
  const onboarding = useOnboarding()
  return <OnboardingScreen {...onboarding} />
}

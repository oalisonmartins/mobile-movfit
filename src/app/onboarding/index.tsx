import useOnboarding from "@/presentation/hooks/screens/use-onboarding"
import { OnboardingScreen } from "@/presentation/screens/onboarding"

const OnboardingContainer = () => {
  const onboarding = useOnboarding()

  return <OnboardingScreen {...onboarding} />
}

export default OnboardingContainer

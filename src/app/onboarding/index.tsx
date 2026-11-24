import useOnboarding from "@/hooks/screens/use-onboarding"
import { OnboardingScreen } from "@/screens/onboarding"

const OnboardingContainer = () => {
  const onboarding = useOnboarding()

  return <OnboardingScreen {...onboarding} />
}

export default OnboardingContainer

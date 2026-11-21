import useOnboarding from "@/hooks/useOnboarding"
import { OnboardingScreen } from "@/screens/onboarding"

const OnboardingContainer = () => {
  const onboarding = useOnboarding()

  return <OnboardingScreen {...onboarding} />
}

export default OnboardingContainer

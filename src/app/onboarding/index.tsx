import useOnboarding from "@/hooks/useOnboarding"
import { OnboardingScreen } from "@/screens/onboarding"

const OnboardingContainer = () => {
  const {
    control,
    step,
    draft,
    safeAreaInsets,
    errors,
    scroll,
    isReady,
    buttonLabel,
    isSubmitting,
    advance,
    goTo,
    signout,
    emphasizedMuscles,
    unitSystem,
  } = useOnboarding()

  return (
    <OnboardingScreen
      control={control}
      step={step}
      draft={draft}
      safeAreaInsets={safeAreaInsets}
      errors={errors}
      scroll={scroll}
      isSubmitting={isSubmitting}
      isReady={isReady}
      buttonLabel={buttonLabel}
      advance={advance}
      goTo={goTo}
      signout={signout}
      emphasizedMuscles={emphasizedMuscles}
      unitSystem={unitSystem}
    />
  )
}

export default OnboardingContainer

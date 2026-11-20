import { useRef, useState } from "react"
import { View } from "react-native"
import {
  KeyboardAwareScrollView,
  type KeyboardAwareScrollViewRef,
} from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Button } from "@/components/common/Button"
import { StickyFooter } from "@/components/common/Layout"
import {
  type Errors,
  initialDraft,
  toPayload,
  validate,
} from "@/components/screens/onboarding/draft"
import { Steps } from "@/components/screens/onboarding/Steps"
import {
  ONBOARDING_STEPS,
  Topbar,
} from "@/components/screens/onboarding/Topbar"
import { DEFAULT_UNIT_SYSTEM } from "@/constants/units"
import { useCompleteOnboarding } from "@/hooks/mutations/onboarding/use-complete-onboarding"
import { useFinishOnboarding } from "@/hooks/mutations/onboarding/use-finish-onboarding"
import useSignout from "@/hooks/useSignout"
import {
  createBodyMeasurementsSchema,
  createProfileSchema,
  dietPreferenceSchema,
  workoutPreferenceSchema,
} from "@/schemas/onboarding"

const COPY = [
  {
    title: "Sobre você",
    description:
      "Seu objetivo e seu corpo são a base do cálculo de calorias, macros e água.",
  },
  {
    title: "Sua alimentação",
    description:
      "Montamos refeições que respeitam seu estilo, suas restrições e alergias.",
  },
  {
    title: "Seu treino",
    description:
      "Definimos o cronograma da semana e ajustamos sua meta de água.",
  },
]

const LAST_QUESTION_STEP = ONBOARDING_STEPS.length - 1
const READY_STEP = ONBOARDING_STEPS.length

export const OnboardingScreen = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const { signout } = useSignout()

  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState(initialDraft)
  const [errors, setErrors] = useState<Errors>({})

  const insets = useSafeAreaInsets()
  const scroll = useRef<KeyboardAwareScrollViewRef>(null)

  const { mutate: completeOnboarding, isPending: isCompletingOnboarding } =
    useCompleteOnboarding()
  const { mutate: finishOnboarding, isPending: isFinishingOnboarding } =
    useFinishOnboarding()

  const isReady = step === READY_STEP

  const goTo = (nextStep: number) => {
    setErrors({})
    setStep(nextStep)

    scroll.current?.scrollTo({
      y: 0,
      animated: false,
    })
  }

  const validateStep = (): Errors => {
    if (step === 0) {
      return validate(
        createProfileSchema(draft.profile.unitSystem ?? DEFAULT_UNIT_SYSTEM),
        draft.profile,
      )
    }

    if (step === 1) {
      return validate(dietPreferenceSchema, draft.dietPreference)
    }

    return {
      ...validate(workoutPreferenceSchema, draft.workoutPreference),
      ...validate(
        createBodyMeasurementsSchema(
          draft.profile.unitSystem ?? DEFAULT_UNIT_SYSTEM,
        ),
        draft.bodyMeasurements,
      ),
    }
  }

  const advance = () => {
    if (isReady) {
      finishOnboarding(undefined, {
        onError: error => toast.error(error.message),
      })

      return
    }

    const stepErrors = validateStep()
    setErrors(stepErrors)

    if (Object.keys(stepErrors).length) {
      toast.error("Revise os campos destacados")
      return
    }

    if (step === LAST_QUESTION_STEP) {
      completeOnboarding(toPayload(draft), {
        onSuccess: () => goTo(READY_STEP),
        onError: error => toast.error(error.message),
      })

      return
    }

    goTo(step + 1)
  }

  const ctaLabel = isReady
    ? "Começar a usar o Movfit"
    : step === LAST_QUESTION_STEP
      ? "Criar meu plano"
      : "Continuar"

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      {isReady ? (
        <View style={{ height: insets.top + spacing[4] }} />
      ) : (
        <Topbar
          step={step}
          isBackDisabled={isCompletingOnboarding}
          onBack={() => goTo(step - 1)}
          onSignout={() => signout()}
        />
      )}

      <KeyboardAwareScrollView
        ref={scroll}
        bottomOffset={sizes.button.lg + spacing[8]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: sizes.screen.paddingX,
          paddingTop: spacing[2],
          paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
          gap: spacing[5],
        }}
      >
        {isReady ? (
          <Steps.Ready draft={draft} />
        ) : (
          <Steps.Header
            step={step + 1}
            total={ONBOARDING_STEPS.length}
            title={COPY[step].title}
            description={COPY[step].description}
          />
        )}

        {step === 0 && (
          <Steps.Profile
            value={draft.profile}
            onChange={profile => setDraft(current => ({ ...current, profile }))}
            errors={errors}
          />
        )}

        {step === 1 && (
          <Steps.Diet
            value={draft.dietPreference}
            onChange={dietPreference =>
              setDraft(current => ({ ...current, dietPreference }))
            }
            errors={errors}
          />
        )}

        {step === 2 && (
          <>
            <Steps.Workout
              value={draft.workoutPreference}
              onChange={workoutPreference =>
                setDraft(current => ({ ...current, workoutPreference }))
              }
              errors={errors}
            />
            <Steps.BodyMeasurements
              value={draft.bodyMeasurements}
              onChange={bodyMeasurements =>
                setDraft(current => ({ ...current, bodyMeasurements }))
              }
              errors={errors}
              emphasizedMuscles={draft.workoutPreference.emphasizedMuscles}
              unitSystem={draft.profile.unitSystem ?? DEFAULT_UNIT_SYSTEM}
            />
          </>
        )}
      </KeyboardAwareScrollView>

      <StickyFooter>
        <Button
          label={ctaLabel}
          size="lg"
          onPress={advance}
          loading={isCompletingOnboarding || isFinishingOnboarding}
          style={{ flex: 1 }}
        />
      </StickyFooter>
    </View>
  )
}

export default OnboardingScreen

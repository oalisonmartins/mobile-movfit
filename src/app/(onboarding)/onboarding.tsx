import { useRef, useState } from "react"
import { ScrollView, type ScrollViewInstance, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { toast } from "sonner-native"
import { Button } from "@/components/Button"
import { StickyFooter } from "@/components/Layout"
import { Logo } from "@/components/Logo"
import { type Errors, initialDraft, toPayload, validate } from "@/components/onboarding/draft"
import { WIZARD_STEPS, WizardProgress } from "@/components/onboarding/Progress"
import { Steps } from "@/components/onboarding/Steps"
import { Text } from "@/components/Text"
import { useAuth } from "@/contexts/auth"
import { useTheme } from "@/contexts/theme"
import { useCompleteOnboarding } from "@/hooks/mutations/onboarding/use-complete-onboarding"
import { useFinishOnboarding } from "@/hooks/mutations/onboarding/use-finish-onboarding"
import {
  bodyMeasurementsSchema,
  dietPreferenceSchema,
  profileSchema,
  workoutPreferenceSchema,
} from "@/schemas/onboarding"

const COPY = [
  {
    title: "Sobre você",
    description: "Esses dados são a base de todo cálculo do app.",
  },
  {
    title: "Sua alimentação",
    description: "Usamos isso pra montar refeições que respeitam seu estilo, restrições e alergias.",
  },
  {
    title: "Seu treino",
    description: "Usamos isso pra montar o cronograma e ajustar sua meta de água.",
  },
  {
    title: "Suas medidas",
    description:
      "Opcional. Registrar agora cria o ponto de partida da sua evolução — dá pra começar com um ou dois músculos.",
  },
  {
    title: "Revise antes de confirmar",
    description: "Nada foi salvo ainda. Confira os dados e confirme para criarmos suas metas.",
  },
  {
    title: "Pronto — calculamos suas metas",
    description: "Nada disso foi digitado por você. Saiu do seu peso, altura, idade, objetivo e dias de treino.",
  },
]

const READY = 5

export default function OnboardingScreen() {
  const { colors, sizes, spacing } = useTheme()
  const { signout } = useAuth()

  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState(initialDraft)
  const [errors, setErrors] = useState<Errors>({})

  const insets = useSafeAreaInsets()
  const scroll = useRef<ScrollViewInstance>(null)

  const { mutate: completeOnboarding, isPending: isCompletingOnboarding } = useCompleteOnboarding()
  const { mutate: finishOnboarding, isPending: isFinishingOnboarding } = useFinishOnboarding()

  const goTo = (next: number) => {
    setErrors({})
    setStep(next)

    scroll.current?.scrollTo({
      y: 0,
      animated: false,
    })
  }

  const validateStep = () => {
    const result = [
      () => validate(profileSchema, draft.profile),
      () => validate(dietPreferenceSchema, draft.dietPreference),
      () => validate(workoutPreferenceSchema, draft.workoutPreference),
      () => validate(bodyMeasurementsSchema, draft.bodyMeasurements),
    ][step]?.()

    return result ?? {}
  }

  const next = () => {
    if (step === READY) {
      finishOnboarding(undefined, {
        onError: error => toast.error(error.message),
      })

      return
    }

    if (step === 4) {
      completeOnboarding(toPayload(draft), {
        onSuccess: () => goTo(READY),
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

    goTo(step + 1)
  }

  const cta = step === 4 ? "Confirmar e criar metas" : step === READY ? "Entrar no Movfit" : "Continuar"

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <View
        style={{
          paddingTop: insets.top + spacing[2],
          paddingHorizontal: sizes.screen.paddingX,
          paddingBottom: spacing[3],
          gap: spacing[4],
          backgroundColor: colors.surface.glass,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Logo />

          {step < READY && (
            <Text
              variant="label"
              tone="muted"
              accessibilityRole="button"
              onPress={() => signout()}
              style={{ padding: spacing[2] }}
            >
              Sair
            </Text>
          )}
        </View>

        <WizardProgress current={step} />
      </View>

      <ScrollView
        ref={scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
          gap: spacing[5],
        }}
      >
        <Steps.Header
          step={step < READY ? step + 1 : undefined}
          total={WIZARD_STEPS.length}
          title={COPY[step].title}
          description={COPY[step].description}
        />

        {step === 0 && (
          <Steps.Profile
            value={draft.profile}
            onChange={profile => setDraft(draft => ({ ...draft, profile }))}
            errors={errors}
          />
        )}

        {step === 1 && (
          <Steps.Diet
            value={draft.dietPreference}
            onChange={dietPreference => setDraft(draft => ({ ...draft, dietPreference }))}
            errors={errors}
          />
        )}

        {step === 2 && (
          <Steps.Workout
            value={draft.workoutPreference}
            onChange={workoutPreference => setDraft(draft => ({ ...draft, workoutPreference }))}
            errors={errors}
          />
        )}

        {step === 3 && (
          <Steps.BodyMeasurements
            value={draft.bodyMeasurements}
            onChange={bodyMeasurements => setDraft(draft => ({ ...draft, bodyMeasurements }))}
            errors={errors}
            emphasizedMuscles={draft.workoutPreference.emphasizedMuscles}
          />
        )}

        {step === 4 && <Steps.Summary draft={draft} onEdit={goTo} />}

        {step === READY && <Steps.Ready />}
      </ScrollView>

      <StickyFooter>
        {step > 0 && step < READY && (
          <Button label="Voltar" variant="outline" onPress={() => goTo(step - 1)} disabled={isCompletingOnboarding} />
        )}

        <Button
          label={cta}
          onPress={next}
          loading={isCompletingOnboarding || isFinishingOnboarding}
          style={{ flex: 1 }}
        />
      </StickyFooter>
    </View>
  )
}

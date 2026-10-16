import { useRef, useState } from "react"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { toast } from "sonner-native"
import { Button } from "@/components/Button"
import { StickyFooter } from "@/components/Layout"
import { Logo } from "@/components/Logo"
import {
  dietSchema,
  type Errors,
  initialDraft,
  measuresSchema,
  profileSchema,
  toPayload,
  validate,
  workoutSchema,
} from "@/components/onboarding/draft"
import { WIZARD_STEPS, WizardProgress } from "@/components/onboarding/Progress"
import { ReadyStep } from "@/components/onboarding/Ready"
import {
  DietStep,
  MeasuresStep,
  ProfileStep,
  StepHeader,
  SummaryStep,
  WorkoutStep,
} from "@/components/onboarding/Steps"
import { Text } from "@/components/Text"
import { useAuth } from "@/contexts/auth"
import { useTheme } from "@/contexts/theme"
import { useCompleteOnboarding } from "@/hooks/mutations/onboarding/use-complete-onboarding"
import { useFinishOnboarding } from "@/hooks/mutations/onboarding/use-finish-onboarding"

const COPY = [
  { title: "Sobre você", description: "Esses dados são a base de todo cálculo do app." },
  { title: "Seu objetivo com a dieta", description: "É o que define quantas calorias você recebe por dia." },
  { title: "Seu treino", description: "Usamos isso pra montar o cronograma e ajustar sua meta de água." },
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

  const insets = useSafeAreaInsets()
  const scroll = useRef<ScrollView>(null)

  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState(initialDraft)
  const [errors, setErrors] = useState<Errors>({})

  const complete = useCompleteOnboarding()
  const finish = useFinishOnboarding()

  const goTo = (next: number) => {
    setErrors({})
    setStep(next)
    scroll.current?.scrollTo({ y: 0, animated: false })
  }

  const validateStep = () => {
    const result = [
      () => validate(profileSchema, draft.profile),
      () => validate(dietSchema, draft.diet),
      () => validate(workoutSchema, draft.workout),
      () => validate(measuresSchema, draft.measures),
    ][step]?.()
    return result ?? {}
  }

  const next = () => {
    if (step === READY) {
      finish.mutate(undefined, {
        onError: error => toast.error(error.message),
      })
      return
    }
    if (step === 4) {
      complete.mutate(toPayload(draft), {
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
          {step < READY ? (
            <Text
              variant="label"
              tone="muted"
              accessibilityRole="button"
              onPress={() => signout()}
              style={{ padding: spacing[2] }}
            >
              Sair
            </Text>
          ) : null}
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
        <StepHeader
          step={step < READY ? step + 1 : undefined}
          total={WIZARD_STEPS.length}
          title={COPY[step].title}
          description={COPY[step].description}
        />
        {step === 0 ? (
          <ProfileStep value={draft.profile} onChange={profile => setDraft(d => ({ ...d, profile }))} errors={errors} />
        ) : null}
        {step === 1 ? (
          <DietStep value={draft.diet} onChange={diet => setDraft(d => ({ ...d, diet }))} errors={errors} />
        ) : null}
        {step === 2 ? (
          <WorkoutStep value={draft.workout} onChange={workout => setDraft(d => ({ ...d, workout }))} errors={errors} />
        ) : null}
        {step === 3 ? (
          <MeasuresStep
            value={draft.measures}
            onChange={measures => setDraft(d => ({ ...d, measures }))}
            errors={errors}
            emphasized={draft.workout.emphasizedMuscles}
          />
        ) : null}
        {step === 4 ? <SummaryStep draft={draft} onEdit={goTo} /> : null}
        {step === READY ? <ReadyStep /> : null}
      </ScrollView>

      <StickyFooter>
        {step > 0 && step < READY ? (
          <Button label="Voltar" variant="outline" onPress={() => goTo(step - 1)} disabled={complete.isPending} />
        ) : null}
        <Button label={cta} onPress={next} loading={complete.isPending || finish.isPending} style={{ flex: 1 }} />
      </StickyFooter>
    </View>
  )
}

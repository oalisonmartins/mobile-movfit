import type { OnboardingQuestionStep } from "@/constants/onboarding"

type StepCopy = {
  title: string
  description: string
}

const ONBOARDING_COPY: Record<OnboardingQuestionStep, StepCopy> = {
  goal: {
    title: "Qual é o seu objetivo?",
    description: "É a base do cálculo de calorias, macros e água.",
  },
  body: {
    title: "Seu corpo",
    description: "Com isso calculamos quanto você gasta por dia.",
  },
  routine: {
    title: "Quanto você se movimenta?",
    description: "Pense no dia todo, não só no treino.",
  },
  diet: {
    title: "Sua alimentação",
    description: "Montamos refeições que respeitam seu estilo.",
  },
  training: {
    title: "Seu treino",
    description: "Escolha os dias da semana e quanto tempo cada treino dura.",
  },
  focus: {
    title: "Algum músculo em foco?",
    description: "Escolha até 2. Eles ganham mais séries no seu plano.",
  },
}

const ONBOARDING_SUMMARY_COPY = {
  title: "Seu plano está pronto",
  description: "Calculado com seu peso, altura, idade, objetivo e rotina.",
} as const

const ONBOARDING_ACTIONS_COPY = {
  continue: "Continuar",
  createPlan: "Criar meu plano",
  start: "Começar a usar o Movfit",
  back: "Voltar ao passo anterior",
  signout: "Sair",
  signoutAccessibilityLabel: "Sair da conta",
  invalidFields: "Revise os campos destacados",
} as const

const describeStepPosition = (step: number, total: number) =>
  `Passo ${step} de ${total}`

export {
  describeStepPosition,
  ONBOARDING_ACTIONS_COPY,
  ONBOARDING_COPY,
  ONBOARDING_SUMMARY_COPY,
  type StepCopy,
}

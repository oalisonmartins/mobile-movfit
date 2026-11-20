const ONBOARDING_COPY = [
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
] as const

const ONBOARDING_SUMMARY_COPY = {
  title: "Seu plano está pronto",
  description:
    "Calculamos suas metas a partir do seu peso, altura, idade, objetivo e rotina de treino.",
} as const

type StepCopy = {
  title: string
  description: string
}

export { ONBOARDING_COPY, ONBOARDING_SUMMARY_COPY, type StepCopy }

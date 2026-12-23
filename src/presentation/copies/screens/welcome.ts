import { AreaChipData } from "@/presentation/types/area-chip"

const WELCOME_AREA_CHIPS = [
  { area: "workout", icon: "dumbbell", label: "Treino" },
  { area: "diet", icon: "utensils", label: "Dieta" },
  { area: "hydration", icon: "droplet", label: "Água" },
  { area: "progress", icon: "trend", label: "Progresso" },
] satisfies AreaChipData[]

const WELCOME_COPY = {
  brandLabel: "Movfit",
  areas: WELCOME_AREA_CHIPS,
  title: "Treino, dieta, água e peso. Tudo no mesmo lugar.",
  description:
    "Responda algumas perguntas e receba metas calculadas para o seu corpo e o seu objetivo.",
  createAccount: "Criar minha conta",
  signin: "Já tenho conta",
} as const

export { WELCOME_COPY }

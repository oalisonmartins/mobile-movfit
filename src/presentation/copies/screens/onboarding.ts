import type { OnboardingQuestionStep } from "@/application/adapters/onboarding"
import type { Goal } from "@/application/adapters/profile"
import type {
  ExperienceLevel,
  SessionsDuration,
} from "@/application/adapters/workout"
import type { WeekDay } from "@/shared/enums/week-day"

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
  workout: {
    title: "Seu treino",
    description: "Escolha os dias da semana e quanto tempo cada treino dura.",
  },
  focus: {
    title: "Algum músculo em foco?",
    description: "Escolha até 2. Eles ganham mais séries no seu plano.",
  },
}

const ONBOARDING_GOAL_COPY: Record<Goal, StepCopy> = {
  LOSE_FAT: {
    title: "Perder gordura",
    description: "Déficit calórico, preservando músculo.",
  },
  GAIN_MUSCLE: {
    title: "Ganhar massa",
    description: "Superávit calórico controlado.",
  },
  RECOMPOSITION: {
    title: "Recomposição",
    description: "Perder gordura e ganhar músculo juntos.",
  },
  MAINTENANCE: {
    title: "Manutenção",
    description: "Manter o peso e a composição atuais.",
  },
}

const ONBOARDING_GOAL_GROUP_LABEL = "Objetivo"

const ONBOARDING_BODY_COPY = {
  biologicalSex: "Sexo biológico",
  biologicalSexHint: "Usado só no cálculo do metabolismo.",
  birthDate: "Data de nascimento",
  birthDatePlaceholder: "DD/MM/AAAA",
  height: "Altura",
  currentWeight: "Peso atual",
  targetWeight: "Peso alvo",
  optional: "opcional",
  targetWeightHint: "Ajuda a acompanhar sua evolução até lá.",
} as const

function describeAge(age: number) {
  return age === 1 ? "1 ano" : `${age} anos`
}

const ONBOARDING_ROUTINE_COPY = {
  activityLevel: "Nível de atividade",
  regionHint: "Seu dia fecha à meia-noite desse fuso.",
  change: "Alterar",
  changeAccessibilityLabel: "Alterar região, idioma e unidades",
  close: "Fechar",
  closeAccessibilityLabel: "Fechar ajustes de região",
  timezone: "Fuso",
  timezoneSheetTitle: "Escolha seu fuso horário",
  language: "Idioma",
  unitSystem: "Unidades",
} as const

const ONBOARDING_DIET_COPY = {
  dietType: "Tipo de dieta",
  mealsPerDay: "Refeições por dia",
  restrictions: "Restrições",
  allergies: "Alergias",
  optional: "opcional",
  allergiesHint: "Deixamos de fora do plano os alimentos que você marcar.",
} as const

const MEALS_PER_DAY_DESCRIPTIONS: Record<number, string> = {
  3: "café, almoço e jantar",
  4: "café, almoço, lanche e jantar",
  5: "café, lanche, almoço, lanche e jantar",
  6: "café, lanche, almoço, lanche, jantar e ceia",
}

const ONBOARDING_WORKOUT_COPY = {
  experience: "Experiência com musculação",
  weekDays: "Em quais dias você treina?",
  weekDaysGroup: "Dias de treino",
  duration: "Duração de cada treino",
} as const

const EXPERIENCE_LEVEL_HINTS: Record<ExperienceLevel, string> = {
  BEGINNER: "Está começando agora ou voltando depois de uma pausa.",
  INTERMEDIATE: "Treina há alguns meses e conhece os exercícios básicos.",
  ADVANCED: "Treina há anos e domina as técnicas.",
}

const SESSIONS_DURATION_COPY: Record<SessionsDuration, StepCopy> = {
  SHORT: { title: "Curta", description: "até 40 min" },
  MEDIUM: { title: "Média", description: "40 a 70 min" },
  LONG: { title: "Longa", description: "70 min ou mais" },
}

const REST_WEEK_DAY_NAMES: Record<WeekDay, string> = {
  MONDAY: "segunda",
  TUESDAY: "terça",
  WEDNESDAY: "quarta",
  THURSDAY: "quinta",
  FRIDAY: "sexta",
  SATURDAY: "sábado",
  SUNDAY: "domingo",
}

const MASCULINE_WEEK_DAYS: WeekDay[] = ["SATURDAY", "SUNDAY"]

const WORKOUT_WEEK_COPY = {
  chooseAtLeastOne: "Escolha ao menos 1 dia.",
  noRestDay: "Sem dia de descanso: pense em deixar ao menos um.",
  singleWorkout: "1 treino (A).",
  describeWorkouts: (count: number, lastLetter: string) => {
    return `${count} treinos, de A a ${lastLetter}.`
  },
  describeSingleRest: (weekDay: WeekDay) => {
    return `Descanso ${MASCULINE_WEEK_DAYS.includes(weekDay) ? "no" : "na"} ${REST_WEEK_DAY_NAMES[weekDay]}.`
  },
  describeRests: (names: string) => {
    return `Descanso: ${names}.`
  },
  describeWorkoutRange: (count: number, lastLetter: string) => {
    return count === 1
      ? "1 treino (A)"
      : `${count} treinos, de A a ${lastLetter}`
  },
} as const

function describeWorkoutDaysCount(count: number) {
  return count === 1 ? "1 dia" : `${count} dias`
}

const ONBOARDING_FOCUS_COPY = {
  muscles: "Foco muscular",
  musclesHint: "Nenhum? Tudo bem: o plano fica equilibrado.",
  measurementsTitle: "Medidas de hoje",
  optional: "· opcional",
  measurementsDescription: "Assim você vê a evolução desde o primeiro dia.",
  measurementPlaceholder: "0,0",
} as const

function describeFocusCount(count: number, max: number) {
  return `${count} de ${max}`
}

const ONBOARDING_CREATING_COPY = {
  title: "Montando seu plano",
  description: "Leva só alguns segundos.",
  calories: "Calorias e macros",
  workout: "Semana de treino",
  hydration: "Meta de água",
  calculating: "calculando…",
  done: "pronto",
} as const

const ONBOARDING_SUMMARY_COPY = {
  title: "Seu plano está pronto",
  description: "Calculado com seu peso, altura, idade, objetivo e rotina.",
  calories: "Calorias por dia",
  caloriesUnit: "kcal",
  hydration: "Água por dia",
  liters: "litros",
  workout: "Treino",
  weight: "Peso",
  footer: "Dá para ajustar tudo depois em Perfil › Metas e preferências.",
  loadError: "Não conseguimos carregar suas metas agora.",
  macroShort: { proteins: "Proteína", carbohydrates: "Carbo", fats: "Gordura" },
} as const

function describeWorkoutsPerWeek(count: number) {
  return `${count} por semana`
}

const ONBOARDING_ACTIONS_COPY = {
  continue: "Continuar",
  createPlan: "Criar meu plano",
  start: "Começar a usar o Movfit",
  back: "Voltar ao passo anterior",
  signout: "Sair",
  signoutAccessibilityLabel: "Sair da conta",
  invalidFields: "Revise os campos destacados",
} as const

function describeStepPosition(step: number, total: number) {
  return `Passo ${step} de ${total}`
}

export {
  describeAge,
  describeFocusCount,
  describeStepPosition,
  describeWorkoutDaysCount,
  describeWorkoutsPerWeek,
  EXPERIENCE_LEVEL_HINTS,
  MEALS_PER_DAY_DESCRIPTIONS,
  ONBOARDING_ACTIONS_COPY,
  ONBOARDING_BODY_COPY,
  ONBOARDING_COPY,
  ONBOARDING_CREATING_COPY,
  ONBOARDING_DIET_COPY,
  ONBOARDING_FOCUS_COPY,
  ONBOARDING_GOAL_COPY,
  ONBOARDING_GOAL_GROUP_LABEL,
  ONBOARDING_ROUTINE_COPY,
  ONBOARDING_SUMMARY_COPY,
  ONBOARDING_WORKOUT_COPY,
  REST_WEEK_DAY_NAMES,
  SESSIONS_DURATION_COPY,
  type StepCopy,
  WORKOUT_WEEK_COPY,
}

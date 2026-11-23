import type { MacroTargetMissingData } from "@/enums/macro-target"

const MACRO_TARGET_COPY = {
  title: "Sua meta",
  back: "Voltar",
  loading: "Carregando sua meta",
  caloriesUnit: "kcal por dia",
  goals: {
    protein: "Proteína",
    carbs: "Carbo",
    fat: "Gordura",
    fiber: "Fibra",
  },
  hint: "O app recalcula sozinho quando seu peso, treino ou rotina mudam.",
  describeDayTargets: (trainingDay: string, restDay: string) =>
    `Dia de treino ${trainingDay} kcal · descanso ${restDay} kcal. Só o carboidrato muda.`,
  calculation: {
    title: "Como chegamos nesse número",
    basal: "Seu corpo em repouso",
    basalDescription: "O que você gasta só para viver",
    maintenance: "Para manter o peso",
    maintenanceDescription: "Com sua rotina, passos e treinos",
    pace: "Ritmo esperado",
  },
  describeKcal: (value: string) => `${value} kcal`,
  precision: {
    title: "Precisão da meta",
    describeLevel: (level: string) => `Precisão ${level.toLowerCase()}`,
    levelDescriptions: {
      LOW: "Calculada com o básico. Conte um pouco mais e ela fica mais certeira.",
      MEDIUM: "Uma boa estimativa. Dá para deixar ainda mais certeira.",
      HIGH: "Ajustada pela sua evolução real.",
    },
    missingData: {
      BODY_FAT_PERCENTAGE: "Percentual de gordura",
      DAILY_STEPS: "Passos do celular",
      TRAINING_STYLE: "Tipo de treino",
      WEIGHT_CHANGE_PACE: "Ritmo para chegar na meta",
      EVOLUTION_CALIBRATION: "Sua evolução",
    } satisfies Record<MacroTargetMissingData, string>,
    missingDescription: "Opcional · toque para informar",
    evolutionFooter:
      "Com o tempo, seus registros de peso deixam a meta ainda mais certeira.",
  },
  settings: {
    title: "Deixe o app cuidar",
    suggestions: "Ajustar pela minha evolução",
    suggestionsDescription:
      "Se o seu peso mostrar que a meta pode melhorar, a gente sugere. Nada muda sem o seu ok.",
    trainingDay: "Comer mais em dia de treino",
    trainingDayDescription:
      "Mais carboidrato quando você treina e menos no descanso.",
  },
  saveError: "Não foi possível salvar agora. Tente de novo.",
} as const

export { MACRO_TARGET_COPY }

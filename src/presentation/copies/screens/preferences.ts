const PREFERENCES_COPY = {
  title: "Metas e preferências",
  back: "Voltar",
  sections: {
    objective: {
      title: "Objetivo",
      description: "É a base do cálculo de calorias, macros e água.",
    },
    body: {
      title: "Corpo e rotina",
      description: "Usamos para calcular seu gasto diário.",
    },
    diet: {
      title: "Alimentação",
      description: "Ajusta as sugestões de refeições e alimentos.",
    },
    workout: {
      title: "Treino",
      description: "Vale para os próximos planos gerados para você.",
    },
  },
  target: {
    title: "Sua meta",
    description: "Veja como ela é calculada e deixe mais precisa",
  },
  describeTargetPrecision: (level: string, missingCount: number) => {
    return missingCount === 0
      ? `Precisão ${level.toLowerCase()} · veja como é calculada`
      : `Precisão ${level.toLowerCase()} · ${missingCount === 1 ? "1 dado opcional" : `${missingCount} dados opcionais`} para melhorar`
  },
  caloriesUnit: "kcal por dia",
  goals: {
    protein: "Proteína",
    carbs: "Carbo",
    fat: "Gordura",
    hydration: "Água",
  },
  goalsHint: "O app recalcula sozinho quando algo abaixo muda.",
  describeTarget: (weight: string, unit: string) => {
    return `meta ${weight} ${unit}`
  },
  describeMeals: (count: number) => {
    return count === 1 ? "1 refeição" : `${count} refeições`
  },
  noRestrictions: "sem restrições",
  describeDays: (count: number) => {
    return count === 1 ? "1 dia por semana" : `${count} dias por semana`
  },
  save: "Salvar",
  saved: "Preferências salvas e metas recalculadas",
  invalidSection: "Esta seção não existe.",
  rejectedExercises: {
    title: "Exercícios que você não faz",
    description: "Eles ficam fora dos planos gerados e das sugestões.",
    restore: "Voltar a sugerir",
    describeRestore: (name: string) => {
      return `Voltar a sugerir ${name}`
    },
  },
} as const

export { PREFERENCES_COPY }

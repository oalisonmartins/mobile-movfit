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
    training: {
      title: "Treino",
      description: "Vale para os próximos planos gerados para você.",
    },
  },
  caloriesUnit: "kcal por dia",
  goals: {
    protein: "Proteína",
    carbs: "Carbo",
    fat: "Gordura",
    water: "Água",
  },
  goalsHint:
    "Calculadas a partir do que está abaixo. Mudou algo? As metas se ajustam ao salvar.",
  describeTarget: (weight: string, unit: string) => `meta ${weight} ${unit}`,
  describeMeals: (count: number) =>
    count === 1 ? "1 refeição" : `${count} refeições`,
  noRestrictions: "sem restrições",
  describeDays: (count: number) =>
    count === 1 ? "1 dia por semana" : `${count} dias por semana`,
  save: "Salvar",
  saved: "Preferências salvas e metas recalculadas",
  invalidSection: "Esta seção não existe.",
} as const

export { PREFERENCES_COPY }

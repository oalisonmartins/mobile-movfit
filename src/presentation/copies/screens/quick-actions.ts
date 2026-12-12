const QUICK_ACTIONS_COPY = {
  title: "Registrar",
  openLabel: "Registrar rápido",
  food: { label: "Alimento", description: "Buscar na base" },
  workout: {
    label: "Treino",
    description: (letter: string | null) =>
      letter ? `Próximo: treino ${letter}` : "Ver o plano da semana",
  },
  weight: { label: "Peso", description: "Pesagem de hoje" },
  hydration: {
    label: "Água",
    summary: (consumed: string, target: string) => `${consumed} de ${target}`,
    custom: "Outro",
    added: (amount: string) => `${amount} registrados`,
  },
} as const

export { QUICK_ACTIONS_COPY }

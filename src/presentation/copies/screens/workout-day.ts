const SECONDS_PER_MINUTE = 60

function describeRest(seconds: number) {
  const minutes = Math.floor(seconds / SECONDS_PER_MINUTE)
  const remainingSeconds = seconds % SECONDS_PER_MINUTE

  if (minutes === 0) {
    return `descanso ${remainingSeconds} s`
  }
  if (remainingSeconds === 0) {
    return `descanso ${minutes} min`
  }

  return `descanso ${minutes} min ${remainingSeconds} s`
}

const WORKOUT_DAY_COPY = {
  back: "Voltar",
  edit: "Editar treino",
  fallbackTitle: "Treino",
  notFound: "Treino não encontrado neste plano",
  describeSets: (count: number) => {
    return `${count} ${count === 1 ? "série" : "séries"}`
  },
  describeExercises: (count: number) => {
    return `${count} ${count === 1 ? "exercício" : "exercícios"}`
  },
  describeReps: (minimum: number, maximum: number) => {
    return minimum === maximum
      ? `${minimum} reps`
      : `${minimum} a ${maximum} reps`
  },
  describeRest,
  describeExerciseLabel: (index: number, name: string, meta: string) => {
    return `${index}. ${name}: ${meta}`
  },
  radarLabel: "Músculos do treino",
  describeRadar: (axes: string) => {
    return `Músculos do treino: ${axes}`
  },
  exercises: "Exercícios",
  start: "Começar treino",
  resume: "Continuar treino em andamento",
} as const

export { WORKOUT_DAY_COPY }

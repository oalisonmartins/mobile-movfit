import { WEEK_DAYS, type WeekDay, type WorkoutPreference } from "@/api/types"

/* Sugestão inicial de plano a partir das preferências.
   O backend não gera planos (sem endpoint AUTO): o usuário revisa e salva via POST /workout-plans. */

export interface ExerciseDraft {
  name: string
  sets: string
  reps: string
  rest: string
}

export interface DayDraft {
  weekDay: WeekDay
  isRest: boolean
  name: string
  minutes: string
  exercises: ExerciseDraft[]
}

const ex = (name: string, sets = 3, reps = 12, rest = 60): ExerciseDraft => ({
  name,
  sets: String(sets),
  reps: String(reps),
  rest: String(rest),
})

const TEMPLATES: { name: string; exercises: ExerciseDraft[] }[] = [
  {
    name: "Peito e tríceps",
    exercises: [
      ex("Supino reto", 4, 10, 90),
      ex("Supino inclinado com halteres"),
      ex("Crucifixo"),
      ex("Tríceps corda"),
    ],
  },
  {
    name: "Costas e bíceps",
    exercises: [ex("Puxada frontal", 4, 10, 90), ex("Remada curvada"), ex("Remada baixa"), ex("Rosca direta")],
  },
  {
    name: "Pernas",
    exercises: [
      ex("Agachamento livre", 4, 10, 120),
      ex("Leg press", 4, 12, 90),
      ex("Cadeira extensora"),
      ex("Panturrilha em pé", 4, 15, 45),
    ],
  },
  {
    name: "Ombros e core",
    exercises: [
      ex("Desenvolvimento com halteres", 4, 10, 90),
      ex("Elevação lateral"),
      ex("Prancha", 3, 1, 45),
      ex("Abdominal infra"),
    ],
  },
  {
    name: "Posterior e glúteos",
    exercises: [
      ex("Stiff", 4, 10, 90),
      ex("Elevação pélvica", 4, 12, 90),
      ex("Mesa flexora"),
      ex("Abdução de quadril"),
    ],
  },
]

/** Distribui os dias de treino na semana (ex.: 3 dias → seg, qua, sex) */
const pickTrainingDays = (count: number): WeekDay[] => {
  const patterns: Record<number, number[]> = {
    1: [0],
    2: [0, 3],
    3: [0, 2, 4],
    4: [0, 1, 3, 4],
    5: [0, 1, 2, 3, 4],
    6: [0, 1, 2, 3, 4, 5],
    7: [0, 1, 2, 3, 4, 5, 6],
  }
  return (patterns[Math.min(7, Math.max(1, count))] ?? patterns[3]).map(i => WEEK_DAYS[i])
}

export const suggestPlan = (preference: WorkoutPreference): DayDraft[] => {
  const training = pickTrainingDays(preference.availableDaysPerWeek)
  const minutes = String(Math.min(60, Math.floor(preference.availableTimePerDayInSeconds / 60)))
  let t = 0
  return WEEK_DAYS.map(weekDay => {
    if (!training.includes(weekDay)) return { weekDay, isRest: true, name: "", minutes: "0", exercises: [] }
    const template = TEMPLATES[t++ % TEMPLATES.length]
    return { weekDay, isRest: false, name: template.name, minutes, exercises: template.exercises.map(e => ({ ...e })) }
  })
}

import { WorkoutTemplate } from "@/types/workout-draft"
import { createExerciseDraft } from "@/utils/workouts/create-exercise-draft"

export const MIN_TRAINING_DAYS = 1

export const MAX_TRAINING_DAYS = 7

export const DEFAULT_TRAINING_DAYS = 3

export const MAX_SUGGESTED_SESSION_MINUTES = 60

export const TRAINING_DAY_PATTERNS: Record<number, number[]> = {
  1: [0],
  2: [0, 3],
  3: [0, 2, 4],
  4: [0, 1, 3, 4],
  5: [0, 1, 2, 3, 4],
  6: [0, 1, 2, 3, 4, 5],
  7: [0, 1, 2, 3, 4, 5, 6],
}

export const WORKOUT_TEMPLATES: WorkoutTemplate[] = [
  {
    name: "Peito e tríceps",
    exercises: [
      createExerciseDraft("Supino reto", 4, 10, 90),
      createExerciseDraft("Supino inclinado com halteres"),
      createExerciseDraft("Crucifixo"),
      createExerciseDraft("Tríceps corda"),
    ],
  },
  {
    name: "Costas e bíceps",
    exercises: [
      createExerciseDraft("Puxada frontal", 4, 10, 90),
      createExerciseDraft("Remada curvada"),
      createExerciseDraft("Remada baixa"),
      createExerciseDraft("Rosca direta"),
    ],
  },
  {
    name: "Pernas",
    exercises: [
      createExerciseDraft("Agachamento livre", 4, 10, 120),
      createExerciseDraft("Leg press", 4, 12, 90),
      createExerciseDraft("Cadeira extensora"),
      createExerciseDraft("Panturrilha em pé", 4, 15, 45),
    ],
  },
  {
    name: "Ombros e core",
    exercises: [
      createExerciseDraft("Desenvolvimento com halteres", 4, 10, 90),
      createExerciseDraft("Elevação lateral"),
      createExerciseDraft("Prancha", 3, 1, 45),
      createExerciseDraft("Abdominal infra"),
    ],
  },
  {
    name: "Posterior e glúteos",
    exercises: [
      createExerciseDraft("Stiff", 4, 10, 90),
      createExerciseDraft("Elevação pélvica", 4, 12, 90),
      createExerciseDraft("Mesa flexora"),
      createExerciseDraft("Abdução de quadril"),
    ],
  },
]

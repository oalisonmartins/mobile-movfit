import type { ExperienceLevel } from "@/enums/workout"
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
      createExerciseDraft("Supino reto", 4, 90),
      createExerciseDraft("Supino inclinado com halteres"),
      createExerciseDraft("Crucifixo"),
      createExerciseDraft("Tríceps corda"),
    ],
  },
  {
    name: "Costas e bíceps",
    exercises: [
      createExerciseDraft("Puxada frontal", 4, 90),
      createExerciseDraft("Remada curvada"),
      createExerciseDraft("Remada baixa"),
      createExerciseDraft("Rosca direta"),
    ],
  },
  {
    name: "Pernas",
    exercises: [
      createExerciseDraft("Agachamento livre", 4, 120),
      createExerciseDraft("Leg press", 4, 90),
      createExerciseDraft("Cadeira extensora"),
      createExerciseDraft("Panturrilha em pé", 4, 45),
    ],
  },
  {
    name: "Ombros e core",
    exercises: [
      createExerciseDraft("Desenvolvimento com halteres", 4, 90),
      createExerciseDraft("Elevação lateral"),
      createExerciseDraft("Prancha", 3, 45),
      createExerciseDraft("Abdominal infra"),
    ],
  },
  {
    name: "Posterior e glúteos",
    exercises: [
      createExerciseDraft("Stiff", 4, 90),
      createExerciseDraft("Elevação pélvica", 4, 90),
      createExerciseDraft("Mesa flexora"),
      createExerciseDraft("Abdução de quadril"),
    ],
  },
]

export const DEFAULT_REPS_RANGE_BY_EXPERIENCE: Record<
  ExperienceLevel,
  { minReps: number; maxReps: number }
> = {
  BEGINNER: { minReps: 10, maxReps: 15 },
  INTERMEDIATE: { minReps: 8, maxReps: 12 },
  ADVANCED: { minReps: 6, maxReps: 10 },
}

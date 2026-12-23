import type { MuscleRadarGroupId } from "@/shared/constants/muscle-radar-groups"
import type { WeekDay } from "@/shared/enums/week-day"
import type { EmphasizedMuscle } from "@/shared/enums/workout"
import type { WorkoutDay } from "./workout"

export type SetsByMuscle = Partial<Record<EmphasizedMuscle, number>>

export interface WeekSplitDay {
  weekDay: WeekDay
  workoutDay: WorkoutDay | null
  letter: string | null
  focus: EmphasizedMuscle[]
  setsByMuscle: SetsByMuscle
  totalSets: number
}

export interface WeekSplit {
  days: WeekSplitDay[]
  muscles: EmphasizedMuscle[]
  weeklySetsByMuscle: SetsByMuscle
}

export interface MuscleGoalProgress {
  muscle: EmphasizedMuscle
  doneSets: number
  plannedSets: number
  isGoalMet: boolean
}

export interface WeeklyGoalProgress {
  muscles: MuscleGoalProgress[]
  doneSets: number
  plannedSets: number
}

export interface RadarAxisExercise {
  name: string
  sets: number
}

export interface RadarAxis {
  groupId: MuscleRadarGroupId
  label: string
  value: number
  exercises: RadarAxisExercise[]
}

export interface SessionRecord {
  exerciseName: string
  current: string
  previous: string
}

export type WeekTrailStatus = "done" | "today" | "missed" | "pending" | "rest"

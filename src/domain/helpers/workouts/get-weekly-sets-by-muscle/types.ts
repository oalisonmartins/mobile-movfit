import { EmphasizedMuscle } from "@/shared/enums/workout"

export type WeeklyMuscleSource = {
  letter: string
  sets: number
}

export type WeeklyMuscleSets = {
  muscle: EmphasizedMuscle
  sets: number
  sources: WeeklyMuscleSource[]
}

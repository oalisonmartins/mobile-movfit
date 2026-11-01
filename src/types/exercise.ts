import type { EmphasizedMuscle } from "@/enums/workout"

export interface Exercise {
  id: string
  name: string
  primaryMuscle: EmphasizedMuscle | null
  isBodyweight: boolean
}

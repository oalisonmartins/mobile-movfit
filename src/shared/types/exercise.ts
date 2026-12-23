import type { EmphasizedMuscle } from "@/shared/enums/workout"

export interface Exercise {
  id: string
  name: string
  primaryMuscle: EmphasizedMuscle | null
  isBodyweight: boolean
}

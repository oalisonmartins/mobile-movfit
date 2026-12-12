import type { EmphasizedMuscle } from "@/domain/enums/workout"

export interface Exercise {
  id: string
  name: string
  primaryMuscle: EmphasizedMuscle | null
  isBodyweight: boolean
}

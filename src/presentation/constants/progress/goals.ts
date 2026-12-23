import { Goal } from "@/application/adapters/profile"

export const GOAL_PHRASES: Record<Exclude<Goal, "MAINTENANCE">, string> = {
  LOSE_FAT: "perder gordura",
  GAIN_MUSCLE: "ganhar massa muscular",
  RECOMPOSITION: "recomposição corporal",
}

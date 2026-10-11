import { useMutation, useQuery } from "@tanstack/react-query"

import { toApiDay } from "@/lib/format"
import { useWorkoutHistoryStore } from "@/stores/workout"
import { api } from "./client"
import { keys } from "./keys"
import { queryClient } from "./queryClient"
import type { CreateWorkoutPlanInput, WorkoutHistoryItem, WorkoutPlan, WorkoutStreak } from "./types"

export const useActiveWorkoutPlan = () =>
  useQuery({
    queryKey: keys.workout.plan,
    queryFn: async () => (await api.get<{ workoutPlan: WorkoutPlan | null }>("/workout-plans/active")).data.workoutPlan,
  })

export const useCreateWorkoutPlan = () =>
  useMutation({
    mutationFn: async (input: CreateWorkoutPlanInput) =>
      (await api.post<{ workoutPlan: WorkoutPlan }>("/workout-plans", input)).data.workoutPlan,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.workout.all }),
        queryClient.invalidateQueries({ queryKey: keys.workoutPreference }),
        queryClient.invalidateQueries({ queryKey: keys.me }),
      ]),
  })

/* ───────────── TODO(api): histórico e streak ─────────────
   O backend tem o modelo WorkoutSession, mas nenhuma rota. Enquanto isso,
   os treinos concluídos ficam salvos no aparelho (stores/workout.ts). */

export const useWorkoutHistory = (): WorkoutHistoryItem[] => useWorkoutHistoryStore(s => s.history)

const dayKey = (iso: string) => toApiDay(new Date(iso))

export const useWorkoutStreak = (): WorkoutStreak => {
  const history = useWorkoutHistoryStore(s => s.history)
  const days = new Set(history.map(h => dayKey(h.finishedAt)))

  // Sequência atual: dias consecutivos (até hoje/ontem) com treino
  let current = 0
  const cursor = new Date()
  if (!days.has(dayKey(cursor.toISOString()))) cursor.setDate(cursor.getDate() - 1)
  while (days.has(dayKey(cursor.toISOString()))) {
    current++
    cursor.setDate(cursor.getDate() - 1)
  }

  // Semana atual (segunda → domingo)
  const monday = new Date()
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return days.has(dayKey(d.toISOString()))
  })

  return { currentStreakInDays: current, bestStreakInDays: Math.max(current, 0), week }
}

import { useMutation, useQuery } from "@tanstack/react-query"

import { api } from "./client"
import { keys } from "./keys"
import { queryClient } from "./queryClient"
import type { WeightEvolution, WeightLog } from "./types"

export const useWeightEvolution = (from?: string, to?: string) =>
  useQuery({
    queryKey: keys.weight.evolution(from, to),
    queryFn: async () =>
      (await api.get<{ weightEvolution: WeightEvolution }>("/me/weight-logs/evolution", { params: { from, to } })).data
        .weightEvolution,
  })

export const useRegisterWeight = () =>
  useMutation({
    mutationFn: async (input: { weightInKg: number; date: string }) =>
      (await api.post<{ weightLog: WeightLog }>("/weight-log", input)).data.weightLog,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.weight.all }),
        queryClient.invalidateQueries({ queryKey: keys.nutrition.all }),
        queryClient.invalidateQueries({ queryKey: keys.hydration.all }),
      ]),
  })

import { useMutation, useQuery } from "@tanstack/react-query"

import { ApiError, api } from "./client"
import { keys } from "./keys"
import { queryClient } from "./queryClient"
import type {
  BodyMeasurementEvolution,
  BodyMeasurementLog,
  CreateBodyMeasurementLogInput,
  EmphasizedMuscle,
  SuggestedMuscles,
} from "./types"

export const useLatestMeasurement = () =>
  useQuery({
    queryKey: keys.measures.latest,
    queryFn: async () => {
      try {
        return (await api.get<{ bodyMeasurementLog: BodyMeasurementLog }>("/me/body-measurement-logs/latest")).data
          .bodyMeasurementLog
      } catch (error) {
        if (error instanceof ApiError && error.status === 404) return null
        throw error
      }
    },
  })

export const useSuggestedMuscles = () =>
  useQuery({
    queryKey: keys.measures.suggested,
    queryFn: async () => (await api.get<SuggestedMuscles>("/me/body-measurements/suggested-muscles")).data,
    staleTime: Number.POSITIVE_INFINITY,
  })

export const useMeasurementEvolution = (muscles: EmphasizedMuscle[], from?: string) =>
  useQuery({
    queryKey: keys.measures.evolution(muscles, from),
    queryFn: async () => {
      const params = new URLSearchParams()
      for (const m of muscles) params.append("muscles", m)
      if (from) params.append("from", from)
      return (
        await api.get<{ bodyMeasurementEvolution: BodyMeasurementEvolution }>(
          `/me/body-measurements/evolution?${params.toString()}`,
        )
      ).data.bodyMeasurementEvolution
    },
    placeholderData: previous => previous,
  })

export const useCreateMeasurement = () =>
  useMutation({
    mutationFn: async (input: CreateBodyMeasurementLogInput) =>
      (await api.post<{ bodyMeasurementLog: BodyMeasurementLog }>("/body-measurement-logs", input)).data
        .bodyMeasurementLog,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.measures.all }),
  })

import { useMutation, useQuery } from "@tanstack/react-query"

import { addDays, todayApiDay } from "@/lib/format"
import { api } from "./client"
import { keys } from "./keys"
import { queryClient } from "./queryClient"
import type { HydrationEntry, HydrationLogWithEntries, HydrationProgress } from "./types"

export const useHydrationProgress = (day: string) =>
  useQuery({
    queryKey: keys.hydration.progress(day),
    queryFn: async () =>
      (await api.get<{ hydrationLog: HydrationProgress }>("/me/hydration-log/progress", { params: { date: day } })).data
        .hydrationLog,
  })

/** Logs (com entradas) entre dois dias — usado no histórico do dia e no gráfico de 7 dias */
export const useHydrationLogs = (from: string, to: string) =>
  useQuery({
    queryKey: keys.hydration.logs(from, to),
    queryFn: async () => {
      const { hydrationLogs } = (
        await api.get<{ hydrationLogs: HydrationLogWithEntries[] }>("/me/hydration-logs/recent", {
          params: { from, to },
        })
      ).data
      // Entradas "removidas" ficam com 0 ml (o backend não tem DELETE)
      return hydrationLogs.map(log => ({
        ...log,
        hydrationEntries: log.hydrationEntries.filter(e => e.amountConsumedInMl > 0),
      }))
    },
  })

export const lastSevenDays = () => {
  const to = todayApiDay()
  return { from: addDays(to, -6), to }
}

/* ───────────── Mutations com atualização otimista ───────────── */

type ProgressSnapshot = [readonly unknown[], HydrationProgress | undefined][]

const patchProgress = (deltaMl: number): ProgressSnapshot => {
  const key = keys.hydration.progress(todayApiDay())
  const previous = queryClient.getQueryData<HydrationProgress>(key)
  if (previous) {
    const consumed = Math.max(0, previous.totalConsumed.inMl + deltaMl)
    const target = previous.targetConsumptionInMl || 1
    queryClient.setQueryData<HydrationProgress>(key, {
      ...previous,
      totalConsumed: { inMl: consumed, inPercentage: consumed / target },
      totalRemaining: { inMl: Math.max(0, target - consumed), inPercentage: Math.max(0, 1 - consumed / target) },
    })
  }
  return [[key, previous]]
}

const rollback = (snapshot: ProgressSnapshot | undefined) => {
  for (const [key, data] of snapshot ?? []) queryClient.setQueryData(key, data)
}

const invalidate = () => queryClient.invalidateQueries({ queryKey: keys.hydration.all })

export const useAddWater = () =>
  useMutation({
    mutationFn: async (amountInMl: number) =>
      (await api.post<{ hydrationEntry: HydrationEntry }>("/me/hydration-entries", { amountInMl })).data.hydrationEntry,
    onMutate: async amountInMl => {
      await queryClient.cancelQueries({ queryKey: keys.hydration.all })
      return patchProgress(amountInMl)
    },
    onError: (_e, _v, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })

/** "Remove" uma entrada zerando o valor (PATCH) — TODO(api): DELETE /me/hydration-entries */
export const useRemoveWater = () =>
  useMutation({
    mutationFn: async (entry: HydrationEntry) => {
      await api.patch(`/me/hydration-entries/${entry.hydrationLogId}/${entry.id}`, { amountInMl: 0 })
    },
    onMutate: async entry => {
      await queryClient.cancelQueries({ queryKey: keys.hydration.all })
      return patchProgress(-entry.amountConsumedInMl)
    },
    onError: (_e, _v, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })

/** Desfaz a remoção restaurando o valor original */
export const restoreWater = (entry: HydrationEntry) =>
  api
    .patch(`/me/hydration-entries/${entry.hydrationLogId}/${entry.id}`, { amountInMl: entry.amountConsumedInMl })
    .finally(invalidate)

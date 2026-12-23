import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import type { HydrationEntry } from "@/shared/types/hydration-entry"
import type { HydrationLogWithEntries } from "@/shared/types/hydration-log"
import { HydrationProgress } from "@/shared/types/hydration-progress"

function getTodayKeys() {
  const today = toApiDate(nowInTimezone())

  return {
    today,
    progressKey: keys.hydrations.progress(today),
    logsKey: keys.hydrations.logs(today, today),
  }
}

function patchProgress(delta: number) {
  const { progressKey: key } = getTodayKeys()
  const previous = queryClient.getQueryData<HydrationProgress>(key)

  if (previous) {
    const consumed = Math.max(0, previous.totalConsumed.amount + delta)
    const target = previous.targetConsumption || 1

    queryClient.setQueryData<HydrationProgress>(key, {
      ...previous,
      totalConsumed: {
        amount: consumed,
        inPercentage: consumed / target,
      },
      totalRemaining: {
        amount: Math.max(0, target - consumed),
        inPercentage: Math.max(0, 1 - consumed / target),
      },
    })
  }
}

function buildEmptyLog(
  today: string,
  progress: HydrationProgress,
): HydrationLogWithEntries {
  return {
    id: progress.id,
    userId: "",
    date: today,
    unitSystem: progress.unitSystem,
    targetConsumption: progress.targetConsumption,
    totalConsumed: 0,
    goalBreakdown: progress.goalBreakdown,
    hydrationEntries: [],
  }
}

function updateTodayEntries(
  update: (entries: HydrationEntry[]) => HydrationEntry[],
) {
  const { today, progressKey, logsKey } = getTodayKeys()
  const previous = queryClient.getQueryData<HydrationLogWithEntries[]>(logsKey)
  const progress = queryClient.getQueryData<HydrationProgress>(progressKey)
  function isToday(log: HydrationLogWithEntries) {
    return log.date.slice(0, 10) === today
  }
  const todayLog =
    previous?.find(isToday) ?? (progress && buildEmptyLog(today, progress))

  if (!previous || !todayLog) {
    return
  }

  const hydrationEntries = update(todayLog.hydrationEntries)

  queryClient.setQueryData<HydrationLogWithEntries[]>(logsKey, [
    ...previous.filter(log => {
      return !isToday(log)
    }),
    {
      ...todayLog,
      hydrationEntries,
      totalConsumed: hydrationEntries.reduce((total, entry) => {
        return total + entry.amountConsumed
      }, 0),
    },
  ])
}

// Each change is undone by its inverse instead of a snapshot, so a failed request never erases another one still in flight.
export function insertEntry(entry: HydrationEntry) {
  patchProgress(entry.amountConsumed)
  updateTodayEntries(entries => {
    return [...entries, entry]
  })
}

export function removeEntry(
  entry: Pick<HydrationEntry, "id" | "amountConsumed">,
) {
  patchProgress(-entry.amountConsumed)
  updateTodayEntries(entries => {
    return entries.filter(current => {
      return current.id !== entry.id
    })
  })
}

export function changeEntryAmount(
  entry: Pick<HydrationEntry, "id" | "amountConsumed">,
  amount: number,
) {
  patchProgress(amount - entry.amountConsumed)
  updateTodayEntries(entries => {
    return entries.map(current => {
      return current.id === entry.id
        ? { ...current, amountConsumed: amount }
        : current
    })
  })
}

export function replaceEntry(optimisticId: string, entry: HydrationEntry) {
  updateTodayEntries(entries => {
    return entries.map(current => {
      return current.id === optimisticId ? entry : current
    })
  })
}

// Refetching while another entry is still being saved would briefly drop it from the screen.
export function invalidate() {
  if (queryClient.isMutating({ mutationKey: keys.hydrations.all() }) > 1) {
    return
  }

  return queryClient.invalidateQueries({ queryKey: keys.hydrations.all() })
}

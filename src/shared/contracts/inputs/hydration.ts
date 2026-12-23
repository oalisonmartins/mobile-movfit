export interface CreateHydrationEntryInput {
  amount: number
  consumedAt?: string
}

export interface GetHydrationLogsInput {
  from: string
  to: string
}

export interface UpdateHydrationEntryInput {
  hydrationEntryId: string
  hydrationLogId: string
  amount: number
}

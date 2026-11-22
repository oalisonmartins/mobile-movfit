interface RefetchableQuery {
  isEnabled: boolean
  refetch: () => Promise<unknown>
}

export const refetchEnabledQueries = (queries: RefetchableQuery[]) => {
  return Promise.all(
    queries.filter(query => query.isEnabled).map(query => query.refetch()),
  )
}

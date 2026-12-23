interface RefetchableQuery {
  isEnabled: boolean
  refetch: () => Promise<unknown>
}

export function refetchEnabledQueries(queries: RefetchableQuery[]) {
  return Promise.all(
    queries
      .filter(query => {
        return query.isEnabled
      })
      .map(query => {
        return query.refetch()
      }),
  )
}

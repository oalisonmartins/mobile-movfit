import { QueryClient } from "@tanstack/react-query"
import { ApiError } from "@/api/errors"

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (count, error) =>
        !(
          error instanceof ApiError &&
          error.status >= 400 &&
          error.status < 500
        ) && count < 2,
    },
    mutations: {
      retry: 0,
    },
  },
})

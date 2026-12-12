import { QueryClient } from "@tanstack/react-query"
import { ApiError } from "@/infrastructure/http/errors/api-error"

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60,
      // Must cover the persisted cache max age, or restored data is collected early.
      gcTime: 1000 * 60 * 60 * 24,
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

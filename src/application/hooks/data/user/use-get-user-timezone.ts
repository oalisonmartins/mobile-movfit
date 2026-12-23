import { useQuery } from "@tanstack/react-query"
import { meOptions } from "./use-get-me"

export function useGetUserTimezone() {
  return useQuery({
    ...meOptions(),
    select: user => {
      return user.profile?.timezone
    },
  })
}

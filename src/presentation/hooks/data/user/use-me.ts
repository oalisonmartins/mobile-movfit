import { queryOptions, useSuspenseQuery } from "@tanstack/react-query"
import { GetMeService } from "@/infrastructure/http/services/user/get-me-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const meOptions = () => {
  return queryOptions({
    queryKey: keys.users.me(),
    queryFn: () => new GetMeService().execute(),
  })
}

export const useMe = () => useSuspenseQuery(meOptions())

import { queryOptions, useSuspenseQuery } from "@tanstack/react-query"
import { userController } from "@/application/controllers/user-controller"
import { keys } from "@/application/lib/query/keys"

export function meOptions() {
  return queryOptions({
    queryKey: keys.users.me(),
    queryFn: () => {
      return userController.getMe()
    },
  })
}

export function useGetMe() {
  return useSuspenseQuery(meOptions())
}

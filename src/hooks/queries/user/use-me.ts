import { queryOptions, useSuspenseQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { profileService } from "@/services/profile-service"

export const meOptions = () => {
  return queryOptions({
    queryKey: keys.users.me(),
    queryFn: profileService.getMe,
  })
}

export const useMe = () => useSuspenseQuery(meOptions())

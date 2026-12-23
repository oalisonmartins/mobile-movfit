import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { DEFAULT_LOCALE } from "@/shared/constants/locale"
import { User } from "@/shared/types/user"

export function getLocale() {
  const user = queryClient.getQueryData<User>(keys.users.me())

  if (user?.profile) {
    return user.profile.locale
  }

  return DEFAULT_LOCALE
}

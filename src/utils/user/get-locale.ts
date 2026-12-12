import { DEFAULT_LOCALE } from "@/constants/locale"
import { User } from "@/domain/types/user"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"

export const getLocale = () => {
  const user = queryClient.getQueryData<User>(keys.users.me())

  if (user?.profile) {
    return user.profile.locale
  }

  return DEFAULT_LOCALE
}

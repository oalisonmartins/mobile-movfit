import { DEFAULT_LOCALE } from "@/constants/locale"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { User } from "@/types/user"

export const getLocale = () => {
  const user = queryClient.getQueryData<User>(keys.users.me())

  if (user?.profile) {
    return user.profile.locale
  }

  return DEFAULT_LOCALE
}

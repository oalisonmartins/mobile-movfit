import { DEFAULT_LOCALE } from "@/constants/locale"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { User } from "@/types/user"

export const getLocale = () => {
  const me = queryClient.getQueryData<User>(keys.users.me())

  return me?.profile?.locale ?? DEFAULT_LOCALE
}

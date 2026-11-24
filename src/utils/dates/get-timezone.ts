import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { User } from "@/types/user"
import { getDeviceTimezone } from "./get-device-timezone"

export const getTimezone = () => {
  const user = queryClient.getQueryData<User>(keys.users.me())

  if (user?.profile) {
    return user.profile.timezone
  }

  return getDeviceTimezone()
}

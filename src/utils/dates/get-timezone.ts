import { User } from "@/domain/types/user"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { getDeviceTimezone } from "./get-device-timezone"

export const getTimezone = () => {
  const user = queryClient.getQueryData<User>(keys.users.me())

  if (user?.profile) {
    return user.profile.timezone
  }

  return getDeviceTimezone()
}

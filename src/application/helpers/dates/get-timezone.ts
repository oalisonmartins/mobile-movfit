import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { getDeviceTimezone } from "@/shared/helpers/get-device-timezone"
import { User } from "@/shared/types/user"

export function getTimezone() {
  const user = queryClient.getQueryData<User>(keys.users.me())

  if (user?.profile) {
    return user.profile.timezone
  }

  return getDeviceTimezone()
}

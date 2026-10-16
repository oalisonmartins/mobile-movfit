import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { User } from "@/types/user"
import { getDeviceTimezone } from "./get-device-timezone"

export const getTimezone = () => {
  const me = queryClient.getQueryData<User>(keys.users.me())

  return me?.profile?.timezone ?? getDeviceTimezone()
}

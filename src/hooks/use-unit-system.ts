import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/constants/units"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useMe } from "@/hooks/queries/user/use-me"

export const useUnitSystem = () => {
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const unitSystem = profile.data?.unitSystem ?? DEFAULT_UNIT_SYSTEM

  return { unitSystem, units: UNIT_LABELS[unitSystem] }
}

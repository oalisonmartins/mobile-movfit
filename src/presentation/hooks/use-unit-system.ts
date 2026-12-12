import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/constants/units"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useMe } from "@/presentation/hooks/data/user/use-me"

export const useUnitSystem = () => {
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const unitSystem = profile.data?.unitSystem ?? DEFAULT_UNIT_SYSTEM

  return { unitSystem, units: UNIT_LABELS[unitSystem] }
}

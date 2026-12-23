import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/application/adapters/units"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"

export function useUnitSystem() {
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const unitSystem = profile.data?.unitSystem ?? DEFAULT_UNIT_SYSTEM

  return { unitSystem, units: UNIT_LABELS[unitSystem] }
}

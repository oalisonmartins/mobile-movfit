import { HydrationButton } from "@/components/shared/hydration-button"
import { DASHBOARD_QUICK_HYDRATION_AMOUNTS } from "@/constants/hydration"
import { useCreateHydrationEntry } from "@/hooks/mutations/hydration/use-create-hydration-entry"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { toast } from "@/lib/toast"
import { formatVolume } from "@/utils/units/format-volume"

export const QuickButtons = () => {
  const createHydrationEntry = useCreateHydrationEntry()
  const { unitSystem } = useUnitSystem()

  const addHydration = async (amount: number) => {
    try {
      await createHydrationEntry.mutateAsync({ amount })
      toast.success(`${formatVolume(amount, unitSystem)} registrados`)
    } catch (error) {
      toast.error((error as Error).message)
    }
  }

  return DASHBOARD_QUICK_HYDRATION_AMOUNTS[unitSystem].map(amount => (
    <HydrationButton
      key={amount}
      label={`+${formatVolume(amount, unitSystem)}`}
      onPress={() => addHydration(amount)}
    />
  ))
}

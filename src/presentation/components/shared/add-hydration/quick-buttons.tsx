import { DASHBOARD_QUICK_HYDRATION_AMOUNTS } from "@/constants/hydration"
import { toast } from "@/infrastructure/lib/toast"
import { HydrationButton } from "@/presentation/components/shared/hydration-button"
import { useCreateHydrationEntry } from "@/presentation/hooks/data/hydration/use-create-hydration-entry"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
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

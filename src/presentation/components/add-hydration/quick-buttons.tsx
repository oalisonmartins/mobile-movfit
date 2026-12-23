import { formatVolume } from "@/application/helpers/units/format-volume"
import { useCreateHydrationEntry } from "@/application/hooks/data/hydration/use-create-hydration-entry"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { DASHBOARD_QUICK_HYDRATION_AMOUNTS } from "@/presentation/constants/hydration"
import { HydrationButton } from "@/shared/components/hydration-button"
import { toast } from "@/shared/lib/toast"

export function QuickButtons() {
  const createHydrationEntry = useCreateHydrationEntry()
  const { unitSystem } = useUnitSystem()

  async function addHydration(amount: number) {
    try {
      await createHydrationEntry.mutateAsync({ amount })
      toast.success(`${formatVolume(amount, unitSystem)} registrados`)
    } catch (error) {
      toast.error((error as Error).message)
    }
  }

  return DASHBOARD_QUICK_HYDRATION_AMOUNTS[unitSystem].map(amount => {
    return (
      <HydrationButton
        key={amount}
        label={`+${formatVolume(amount, unitSystem)}`}
        onPress={() => {
          return addHydration(amount)
        }}
      />
    )
  })
}

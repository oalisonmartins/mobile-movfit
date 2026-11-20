import { toast } from "sonner-native"
import { WaterButton } from "@/components/common/WaterButton"
import { DASHBOARD_QUICK_WATER_AMOUNTS } from "@/constants/hydration"
import { useCreateHydrationEntry } from "@/hooks/mutations/hydration/use-create-hydration-entry"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { formatVolume } from "@/utils/units/format-volume"

export const QuickButtons = () => {
  const addWater = useCreateHydrationEntry()
  const { unitSystem } = useUnitSystem()

  const drinkWater = async (amount: number) => {
    try {
      await addWater.mutateAsync({ amount })
      toast.success(`${formatVolume(amount, unitSystem)} registrados`)
    } catch (error) {
      toast.error((error as Error).message)
    }
  }

  return DASHBOARD_QUICK_WATER_AMOUNTS[unitSystem].map(amount => (
    <WaterButton
      key={amount}
      label={`+${formatVolume(amount, unitSystem)}`}
      onPress={() => drinkWater(amount)}
    />
  ))
}

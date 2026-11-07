import { toast } from "sonner-native"
import { WaterButton } from "@/components/common/WaterButton"
import { DASHBOARD_QUICK_WATER_AMOUNTS_IN_ML } from "@/constants/hydration"
import { useDashboard } from "@/hooks/use-dashboard"
import { formatMl } from "@/utils/numbers/format-ml"

export const QuickButtons = () => {
  const { addWater } = useDashboard()

  const drinkWater = async (amountInMl: number) => {
    try {
      await addWater.mutateAsync({ amountInMl })
      toast.success(`${formatMl(amountInMl)} registrados`)
    } catch (error) {
      toast.error((error as Error).message)
    }
  }

  return DASHBOARD_QUICK_WATER_AMOUNTS_IN_ML.map(amountInMl => (
    <WaterButton key={amountInMl} label={`+${amountInMl} ml`} onPress={() => drinkWater(amountInMl)} />
  ))
}

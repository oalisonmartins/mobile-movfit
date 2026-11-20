import { router } from "expo-router"
import { Panel } from "@/components/common/Panel"
import { useNutritionProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { MacroSummary } from "../../MacroSummary"

export const MacrosPanel = () => {
  const today = toApiDate(nowInTimezone())

  const { data: progress } = useNutritionProgress(today)

  const goToDietScreen = () => {
    router.navigate("/diet")
  }

  return (
    <Panel.Root>
      <Panel.Header
        title="Macros de hoje"
        action={
          <Panel.Link accessibilityLabel="Ver dieta" onPress={goToDietScreen} />
        }
      />
      <MacroSummary progress={progress} />
    </Panel.Root>
  )
}

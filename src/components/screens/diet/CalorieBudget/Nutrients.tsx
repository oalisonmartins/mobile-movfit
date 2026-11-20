import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Disclosure } from "@/components/common/Disclosure"
import { ProgressTrack } from "@/components/common/Progress"
import { Text } from "@/components/common/Text"
import { SECONDARY_NUTRIENTS } from "@/constants/nutrients"
import { formatNumber } from "@/utils/numbers/format-number"
import { describeGoalGap } from "@/utils/nutrition/describe-goal-gap"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { useCalorieBudget } from "./context"

export const Nutrients = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const { progress } = useCalorieBudget()

  return (
    <Disclosure.Root>
      <Disclosure.Trigger
        openLabel="Ver mais nutrientes"
        closeLabel="Ocultar nutrientes"
      />
      <Disclosure.Content>
        <View style={{ gap: spacing[3], paddingTop: spacing[1] }}>
          {SECONDARY_NUTRIENTS.map(nutrient => {
            const item = pickProgress(progress, nutrient.key)
            const consumed = item?.consumed ?? 0
            const target = item?.target ?? 0
            const unit = item?.unit ?? "g"
            const isOverLimit =
              nutrient.isLimit && target > 0 && consumed > target
            const gap = describeGoalGap({
              consumed,
              target,
              unit,
              isLimit: nutrient.isLimit,
            })

            return (
              <View
                key={nutrient.key}
                accessible
                accessibilityLabel={`${nutrient.label}: ${formatNumber(consumed)} de ${formatNumber(target)} ${unit}. ${gap}`}
                style={{ gap: spacing[1] }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    gap: spacing[2],
                  }}
                >
                  <Text variant="captionStrong" tone="secondary">
                    {nutrient.label}
                  </Text>
                  <Text variant="captionStrong">
                    {formatNumber(consumed)}
                    <Text variant="caption" tone="muted">
                      {` / ${formatNumber(target)} ${unit}`}
                    </Text>
                  </Text>
                </View>
                <ProgressTrack
                  value={target > 0 ? consumed / target : 0}
                  color={
                    isOverLimit ? colors.diet.budget.over : colors.progress.fill
                  }
                  height={sizes.progress.heightSm}
                />
                <Text
                  variant="micro"
                  color={
                    isOverLimit ? colors.palette.warningInk : colors.text.muted
                  }
                >
                  {gap}
                </Text>
              </View>
            )
          })}
        </View>
      </Disclosure.Content>
    </Disclosure.Root>
  )
}

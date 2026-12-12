import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { BAR_HEIGHT } from "@/constants/diet-detail/diet-summary-card"
import { fonts, radii, sizes, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { MacroSplitBar } from "@/presentation/components/shared/macro-split-bar"
import { Text } from "@/presentation/components/shared/text"
import type { MacroGrams } from "@/utils/nutrition/get-macro-calorie-shares/types"

type Macro = {
  key: string
  label: string
  value: string
}

type GapNote = {
  tone: "warning" | "within"
  text: string
}

interface DietSummaryCardProps {
  caloriesValue: string
  caloriesLabel: string
  macroGrams: MacroGrams
  macros: Macro[]
  gapNote: GapNote | null
}

export const DietSummaryCard = ({
  caloriesValue,
  caloriesLabel,
  macroGrams,
  macros,
  gapNote,
}: DietSummaryCardProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietDetail } = colors

  return (
    <View style={[styles.card, { backgroundColor: dietDetail.card }]}>
      <View style={styles.calories}>
        <Text variant="price" style={styles.number}>
          {caloriesValue}
        </Text>

        <Text variant="body" tone="muted" style={styles.caloriesLabel}>
          {caloriesLabel}
        </Text>
      </View>

      <MacroSplitBar macroGrams={macroGrams} height={BAR_HEIGHT} />

      <View style={styles.macros}>
        {macros.map(macro => (
          <Text key={macro.key} variant="caption" color={dietDetail.macroLabel}>
            {`${macro.label} `}

            <Text variant="captionStrong" color={dietDetail.macroValue}>
              {macro.value}
            </Text>
          </Text>
        ))}
      </View>

      {!!gapNote && (
        <View
          style={[styles.gap, { borderTopColor: dietDetail.divider }]}
          accessible
          accessibilityLabel={gapNote.text}
        >
          <Icon
            name="info"
            size={sizes.icon.sm}
            color={dietDetail.gap[gapNote.tone].icon}
          />

          <Text
            variant="sm"
            color={dietDetail.gap[gapNote.tone].text}
            style={styles.gapText}
          >
            {gapNote.text}
          </Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.card,
    padding: spacing[4],
    gap: spacing[2.5],
  },
  calories: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing[1.5],
  },
  number: {
    fontVariant: ["tabular-nums"],
  },
  caloriesLabel: {
    fontFamily: fonts.semibold,
  },
  macros: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: spacing[3.5],
  },
  gap: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing[2],
    paddingTop: spacing[2.5],
    borderTopWidth: 1,
  },
  gapText: {
    flex: 1,
  },
})

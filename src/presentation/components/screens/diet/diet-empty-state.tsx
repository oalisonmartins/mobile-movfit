import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  SLOT_BORDER_WIDTH,
  SLOT_HEIGHT,
  SLOT_RADIUS,
  SLOT_ROW_MIN_HEIGHT,
  TIME_WIDTH,
  TITLE_FONT_SIZE,
  TITLE_LINE_HEIGHT,
} from "@/presentation/constants/diet/diet-empty-state"
import { DIET_COPY } from "@/presentation/copies/screens/diet"
import { Button } from "@/shared/components/button"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, sizes, spacing } from "@/shared/theme"

type Slot = {
  name: string
  time: string
}

interface DietEmptyStateProps {
  description: string
  slots: Slot[]
  onCreateDiet: () => void
  onOpenHistory?: () => void
}

export function DietEmptyState({
  description,
  slots,
  onCreateDiet,
  onOpenHistory,
}: DietEmptyStateProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const accent = colors.area.diet.accent
  const { placeholder } = colors.diet

  return (
    <View style={styles.container}>
      <View style={styles.texts}>
        <View style={styles.label}>
          <Icon name="utensils" size={sizes.icon.sm} color={accent} />

          <Text variant="label" color={accent}>
            {DIET_COPY.empty.label}
          </Text>
        </View>

        <Text style={styles.title} accessibilityRole="header">
          {DIET_COPY.empty.title}
        </Text>

        <Text variant="bodyLg" tone="secondary">
          {description}
        </Text>
      </View>

      <View
        style={styles.slots}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {slots.map(slot => {
          return (
            <View key={`${slot.time}-${slot.name}`} style={styles.slotRow}>
              <Text style={styles.slotTime} color={placeholder.text}>
                {slot.time}
              </Text>

              <View style={[styles.slot, { borderColor: placeholder.border }]}>
                <Text style={styles.slotName} color={placeholder.text}>
                  {slot.name}
                </Text>
              </View>
            </View>
          )
        })}
      </View>

      <View style={styles.actions}>
        <Button
          label={DIET_COPY.empty.createDiet}
          size="lg"
          isFullWidth
          onPress={onCreateDiet}
        />

        {!!onOpenHistory && (
          <Button
            label={DIET_COPY.empty.openHistory}
            variant="ghost"
            isFullWidth
            onPress={onOpenHistory}
          />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[4],
  },
  texts: {
    gap: spacing[1.5],
    paddingHorizontal: spacing[1],
  },
  label: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_LINE_HEIGHT,
    letterSpacing: -0.5,
  },
  slots: {
    paddingHorizontal: spacing[1],
    paddingTop: spacing[1],
  },
  slotRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: SLOT_ROW_MIN_HEIGHT,
  },
  slotTime: {
    width: TIME_WIDTH,
    fontFamily: fonts.bold,
    fontSize: 12,
    fontVariant: ["tabular-nums"],
  },
  slot: {
    flex: 1,
    height: SLOT_HEIGHT,
    borderRadius: SLOT_RADIUS,
    borderWidth: SLOT_BORDER_WIDTH,
    borderStyle: "dashed",
    justifyContent: "center",
    paddingHorizontal: spacing[3.5],
  },
  slotName: {
    fontFamily: fonts.semibold,
    fontSize: 13,
  },
  actions: {
    gap: spacing[1],
  },
})

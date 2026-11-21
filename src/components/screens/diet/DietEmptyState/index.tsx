import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, sizes, spacing } from "@/constants/theme"
import { DIET_COPY } from "@/copies/screens/diet"

const SLOT_HEIGHT = 40
const SLOT_ROW_MIN_HEIGHT = 52
const SLOT_RADIUS = 14
const SLOT_BORDER_WIDTH = 1.5
const TIME_WIDTH = 44
const TITLE_FONT_SIZE = 26
const TITLE_LINE_HEIGHT = 30

type Slot = {
  name: string
  time: string
}

type Props = {
  description: string
  slots: Slot[]
  onCreateDiet: () => void
  onOpenHistory?: () => void
}

export const DietEmptyState = ({
  description,
  slots,
  onCreateDiet,
  onOpenHistory,
}: Props) => {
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
        {slots.map(slot => (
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
        ))}
      </View>

      <View style={styles.actions}>
        <Button
          label={DIET_COPY.empty.createDiet}
          size="lg"
          fullWidth
          onPress={onCreateDiet}
        />
        {onOpenHistory ? (
          <Button
            label={DIET_COPY.empty.openHistory}
            variant="ghost"
            fullWidth
            onPress={onOpenHistory}
          />
        ) : null}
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

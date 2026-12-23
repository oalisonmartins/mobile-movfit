import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { LetterTile } from "@/shared/components/letter-tile"
import { Text } from "@/shared/components/text"
import {
  WEEK_DAY_LABELS,
  WEEK_DAY_SHORT_LABELS,
} from "@/shared/constants/week-day-labels"
import type { WeekDay } from "@/shared/enums/week-day"
import { fonts, spacing } from "@/shared/theme"

interface DayProps {
  weekDay: WeekDay
  letter: string | null
  onToggle: (weekDay: WeekDay) => void
}

export function Day({ weekDay, letter, onToggle }: DayProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const isSelected = letter !== null
  const accessibilityLabel = isSelected
    ? `${WEEK_DAY_LABELS[weekDay]}, treino ${letter}`
    : `${WEEK_DAY_LABELS[weekDay]}, descanso`

  return (
    <Pressable
      onPress={() => {
        onToggle(weekDay)
      }}
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: isSelected }}
      style={({ pressed }) => {
        return [styles.day, { opacity: pressed ? motion.pressedOpacity : 1 }]
      }}
    >
      <Text
        variant="micro"
        color={isSelected ? colors.text.brand : colors.text.muted}
        style={styles.label}
      >
        {WEEK_DAY_SHORT_LABELS[weekDay]}
      </Text>

      <LetterTile
        letter={letter}
        size="lg"
        variant={isSelected ? "solid" : "rest"}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  day: {
    flex: 1,
    alignItems: "center",
    gap: spacing[1.5],
  },
  label: {
    fontFamily: fonts.bold,
  },
})

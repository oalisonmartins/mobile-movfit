import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"
import { TODAY_COPY } from "@/copies/screens/today"
import { Item } from "./Item"

const TITLE_FONT_SIZE = 20
const TITLE_LINE_HEIGHT = 25
const HINT_ICON_SIZE = 20

interface FirstDayChecklistProps {
  checklist: {
    items: {
      key: string
      title: string
      description: string
      icon: "utensils" | "droplet" | "dumbbell"
      area: "diet" | "workout" | "hydration"
      isDone: boolean
      onPress: () => void
    }[]
  }
}

export const FirstDayChecklist = ({ checklist }: FirstDayChecklistProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <>
      <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
        <Text variant="captionStrong" tone="brand">
          {TODAY_COPY.firstDay.eyebrow}
        </Text>
        <Text
          variant="panelTitle"
          accessibilityRole="header"
          style={styles.title}
        >
          {TODAY_COPY.firstDay.title}
        </Text>
        <Text variant="sm" tone="muted" style={styles.description}>
          {TODAY_COPY.firstDay.description}
        </Text>

        <View>
          {checklist.items.map(({ key, ...item }, index) => (
            <Item key={key} isFirst={index === 0} {...item} />
          ))}
        </View>
      </View>

      <View style={[styles.hint, { backgroundColor: colors.surface.card }]}>
        <Icon name="calendar" size={HINT_ICON_SIZE} color={colors.text.muted} />
        <Text variant="sm" tone="secondary" style={styles.hintText}>
          {TODAY_COPY.firstDay.weekSummaryHint}
        </Text>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  card: {
    gap: spacing[1],
    paddingTop: spacing[4],
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[1.5],
    borderRadius: radii["2xl"] + spacing[1],
    overflow: "hidden",
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_LINE_HEIGHT,
  },
  description: {
    paddingBottom: spacing[2],
  },
  hint: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[4],
    borderRadius: radii["2xl"] + spacing[1],
  },
  hintText: {
    flex: 1,
  },
})

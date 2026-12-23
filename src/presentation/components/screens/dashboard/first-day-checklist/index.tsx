import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  HINT_ICON_SIZE,
  TITLE_FONT_SIZE,
  TITLE_LINE_HEIGHT,
} from "@/presentation/constants/dashboard/first-day-checklist"
import { TODAY_COPY } from "@/presentation/copies/screens/today"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"
import { Item } from "./item"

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

export function FirstDayChecklist({ checklist }: FirstDayChecklistProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <>
      <View style={styles.card}>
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
          {checklist.items.map(({ key, ...item }, index) => {
            return <Item key={key} isFirst={index === 0} {...item} />
          })}
        </View>
      </View>

      <View style={styles.hint}>
        <Icon name="calendar" size={HINT_ICON_SIZE} color={colors.text.muted} />

        <Text variant="sm" tone="secondary" style={styles.hintText}>
          {TODAY_COPY.firstDay.weekSummaryHint}
        </Text>
      </View>
    </>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    card: {
      gap: spacing[1],
      paddingTop: spacing[4],
      paddingHorizontal: spacing[4],
      paddingBottom: spacing[1.5],
      borderRadius: radii["2xl"] + spacing[1],
      overflow: "hidden",
      backgroundColor: theme.colors.surface.card,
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
      backgroundColor: theme.colors.surface.card,
    },
    hintText: {
      flex: 1,
    },
  }
})

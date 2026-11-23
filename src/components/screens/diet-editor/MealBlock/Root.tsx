import type { ReactNode } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"

const HEADER_MIN_HEIGHT = 52
const TIME_FONT_SIZE = 13
const KCAL_FONT_SIZE = 13

type Props = {
  name: string
  time: string
  icon: IconName
  kcalLabel: string
  isExpanded: boolean
  error?: string
  fit?: {
    isOnTarget: boolean
    label: string
  }
  onToggle: () => void
  onOpenSettings: () => void
  children: ReactNode
}

export const Root = ({
  name,
  time,
  icon,
  kcalLabel,
  isExpanded,
  error,
  fit,
  onToggle,
  onOpenSettings,
  children,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietEditor } = colors

  return (
    <View style={[styles.card, { backgroundColor: dietEditor.card }]}>
      <View style={styles.header}>
        <Pressable
          onPress={onOpenSettings}
          accessibilityRole="button"
          accessibilityLabel={DIET_EDITOR_COPY.describeMealSettings(name)}
          style={({ pressed }) => [styles.title, pressed && styles.pressed]}
        >
          <Icon name={icon} size={sizes.icon.md} color={dietEditor.mealIcon} />
          <Text variant="bodyLg" style={styles.name} numberOfLines={1}>
            {name}
            <Text tone="muted" style={styles.time}>
              {` · ${time}`}
            </Text>
          </Text>
        </Pressable>
        <Pressable
          onPress={onToggle}
          accessibilityRole="button"
          accessibilityLabel={DIET_EDITOR_COPY.describeToggleMeal(
            name,
            isExpanded,
          )}
          accessibilityState={{ expanded: isExpanded }}
          style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
        >
          <Text tone="muted" style={styles.kcal}>
            {kcalLabel}
          </Text>
          <Icon
            name={isExpanded ? "chevronUp" : "chevronDown"}
            size={sizes.icon.md}
            color={dietEditor.chevron}
          />
        </Pressable>
      </View>
      {fit && !error ? (
        <Text
          variant="captionStrong"
          color={fit.isOnTarget ? dietEditor.onTarget : dietEditor.over}
          accessibilityLiveRegion="polite"
          style={styles.fit}
        >
          {fit.label}
        </Text>
      ) : null}
      {error ? (
        <Text variant="caption" tone="danger" style={styles.error}>
          {error}
        </Text>
      ) : null}
      {isExpanded ? children : null}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.card,
    paddingHorizontal: spacing[3.5],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    minHeight: HEADER_MIN_HEIGHT,
  },
  title: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    minHeight: sizes.minTouch,
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  name: {
    flex: 1,
    fontFamily: fonts.extrabold,
  },
  time: {
    fontFamily: fonts.semibold,
    fontSize: TIME_FONT_SIZE,
  },
  toggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
    minHeight: sizes.minTouch,
  },
  kcal: {
    fontFamily: fonts.bold,
    fontSize: KCAL_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  error: {
    paddingBottom: spacing[2],
  },
  fit: {
    marginTop: -spacing[1.5],
    paddingBottom: spacing[2],
  },
})

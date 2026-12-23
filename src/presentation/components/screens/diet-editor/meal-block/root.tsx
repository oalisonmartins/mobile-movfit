import type { ReactNode } from "react"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  HEADER_MIN_HEIGHT,
  KCAL_FONT_SIZE,
  TIME_FONT_SIZE,
} from "@/presentation/constants/diet-editor/meal-block"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, sizes, spacing } from "@/shared/theme"
import type { IconName } from "@/shared/types/icon"

interface RootProps {
  children: ReactNode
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
}

export function Root({
  children,
  name,
  time,
  icon,
  kcalLabel,
  isExpanded,
  error,
  fit,
  onToggle,
  onOpenSettings,
}: RootProps) {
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
          style={({ pressed }) => {
            return [styles.title, pressed && styles.pressed]
          }}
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
          style={({ pressed }) => {
            return [styles.toggle, pressed && styles.pressed]
          }}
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

      {!!(fit && !error) && (
        <Text
          variant="captionStrong"
          color={fit.isOnTarget ? dietEditor.onTarget : dietEditor.over}
          accessibilityLiveRegion="polite"
          style={styles.fit}
        >
          {fit.label}
        </Text>
      )}

      {!!error && (
        <Text variant="caption" tone="danger" style={styles.error}>
          {error}
        </Text>
      )}

      {isExpanded && children}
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

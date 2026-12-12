import type { ReactNode } from "react"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  KCAL_FONT_SIZE,
  NODE_BORDER_WIDTH,
  NODE_RING_WIDTH,
  NODE_SIZE,
} from "@/constants/diet/meal-timeline"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"
import { MealTimelineTone } from "@/domain/types/meal-timeline"
import { Button } from "@/presentation/components/shared/button"
import { Icon, type IconName } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

type PlanAction = {
  label: string
  isLoading: boolean
  onPress: () => void
}

interface MealProps {
  children?: ReactNode
  name: string
  time: string
  status: string
  tone: MealTimelineTone
  icon: IconName
  kcalLabel: string
  accessibilityLabel: string
  planAction?: PlanAction
  isExpanded?: boolean
  onPress: () => void
}

export const Meal = ({
  children,
  name,
  time,
  status,
  tone,
  icon,
  kcalLabel,
  accessibilityLabel,
  planAction,
  isExpanded,
  onPress,
}: MealProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { timeline } = colors.diet
  const isLogged = tone === "logged"
  const statusColor = isLogged ? colors.text.muted : timeline[tone].status
  const nodeColors = timeline[tone]

  return (
    <View style={styles.row}>
      <View
        style={[styles.nodeRing, { backgroundColor: timeline.nodeRing }]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <View
          style={[
            styles.node,
            { backgroundColor: nodeColors.background },
            tone === "next" && {
              borderWidth: NODE_BORDER_WIDTH,
              borderColor: timeline.next.border,
            },
          ]}
        >
          <Icon
            name={isLogged ? "check" : icon}
            size={sizes.icon.md}
            color={nodeColors.icon}
          />
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: timeline.card }]}>
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={
            isExpanded === undefined ? undefined : { expanded: isExpanded }
          }
          style={({ pressed }) => [styles.content, pressed && styles.pressed]}
        >
          <View style={styles.texts}>
            <Text variant="bodyLg" style={styles.name} numberOfLines={1}>
              {name}

              <Text variant="bodyLg" tone="muted" style={styles.time}>
                {` · ${time}`}
              </Text>
            </Text>

            <Text variant="caption" color={statusColor} numberOfLines={1}>
              {status}
            </Text>
          </View>

          <Text
            style={styles.kcal}
            color={isLogged ? timeline.logged.kcal : timeline.kcal}
          >
            {kcalLabel}
          </Text>

          {!(isExpanded === undefined) && (
            <Icon
              name={isExpanded ? "chevronUp" : "chevronDown"}
              size={sizes.icon.sm}
              color={colors.text.muted}
            />
          )}
        </Pressable>

        {!!isExpanded && children}

        {!!planAction && (
          <Button
            label={planAction.label}
            size="sm"
            variant="outline"
            isLoading={planAction.isLoading}
            onPress={planAction.onPress}
          />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingVertical: spacing[2],
  },
  nodeRing: {
    margin: -NODE_RING_WIDTH,
    padding: NODE_RING_WIDTH,
    borderRadius: radii.full,
    zIndex: 1,
  },
  node: {
    width: NODE_SIZE,
    height: NODE_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    flex: 1,
    borderRadius: radii.tile,
    paddingVertical: spacing[2.5],
    paddingHorizontal: spacing[3.5],
    gap: spacing[2.5],
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  texts: {
    flex: 1,
    gap: spacing[0.5],
  },
  name: {
    fontFamily: fonts.bold,
  },
  time: {
    fontFamily: fonts.semibold,
  },
  kcal: {
    fontFamily: fonts.extrabold,
    fontSize: KCAL_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
})

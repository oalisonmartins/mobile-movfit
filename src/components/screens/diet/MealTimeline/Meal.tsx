import type { ReactNode } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"

const NODE_SIZE = 44
const NODE_RING_WIDTH = 4
const NODE_BORDER_WIDTH = 1.5
const KCAL_FONT_SIZE = 13

export type MealTimelineTone = "logged" | "next" | "missed" | "upcoming"

type PlanAction = {
  label: string
  isLoading: boolean
  onPress: () => void
}

type Props = {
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
  children?: ReactNode
}

export const Meal = ({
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
  children,
}: Props) => {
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
          {isExpanded === undefined ? null : (
            <Icon
              name={isExpanded ? "chevronUp" : "chevronDown"}
              size={sizes.icon.sm}
              color={colors.text.muted}
            />
          )}
        </Pressable>
        {isExpanded ? children : null}
        {planAction ? (
          <Button
            label={planAction.label}
            size="sm"
            variant="outline"
            loading={planAction.isLoading}
            onPress={planAction.onPress}
          />
        ) : null}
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

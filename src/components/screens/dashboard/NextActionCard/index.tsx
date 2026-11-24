import { Check } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { type AreaName, fonts, radii, sizes, spacing } from "@/constants/theme"
import { TODAY_COPY } from "@/copies/screens/today"

const ICON_TILE_SIZE = 44
const ICON_TILE_RADIUS = 14
const TITLE_FONT_SIZE = 17

export type NextAction = {
  kind: "hydration" | "done" | "workout" | "meal"
  title: string
  description: string
  actionLabel: string | null
  isLoading: boolean
  onPress: () => void
}

const VISUALS: Record<NextAction["kind"], { icon: IconName; area: AreaName }> =
  {
    meal: { icon: "bowl", area: "diet" },
    workout: { icon: "dumbbell", area: "workout" },
    hydration: { icon: "droplet", area: "hydration" },
    done: { icon: "sparkle", area: "today" },
  }

type Props = {
  nextAction: NextAction
}

export const NextActionCard = ({ nextAction }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const visual = VISUALS[nextAction.kind]
  const areaColors = colors.area[visual.area]

  return (
    <View style={styles.section}>
      <Text variant="label" tone="muted">
        {TODAY_COPY.now}
      </Text>
      <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
        <View style={styles.header}>
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[styles.iconTile, { backgroundColor: areaColors.soft }]}
          >
            <Icon
              name={visual.icon}
              size={sizes.icon.lg}
              color={areaColors.accent}
            />
          </View>
          <View style={styles.texts}>
            <Text variant="panelTitle" style={styles.title}>
              {nextAction.title}
            </Text>
            <Text variant="sm" tone="muted">
              {nextAction.description}
            </Text>
          </View>
        </View>

        {nextAction.actionLabel ? (
          <Button
            label={nextAction.actionLabel}
            icon={nextAction.kind === "meal" ? Check : undefined}
            fullWidth
            loading={nextAction.isLoading}
            onPress={nextAction.onPress}
          />
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  section: {
    gap: spacing[2.5],
  },
  card: {
    gap: spacing[3.5],
    padding: spacing[4],
    borderRadius: radii["2xl"] + spacing[1],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  iconTile: {
    width: ICON_TILE_SIZE,
    height: ICON_TILE_SIZE,
    borderRadius: ICON_TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
    gap: spacing[0.5],
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
  },
})

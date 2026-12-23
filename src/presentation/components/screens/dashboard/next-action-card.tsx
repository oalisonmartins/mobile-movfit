import { Check } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ICON_TILE_RADIUS,
  ICON_TILE_SIZE,
  TITLE_FONT_SIZE,
  VISUALS,
} from "@/presentation/constants/dashboard/next-action-card"
import { TODAY_COPY } from "@/presentation/copies/screens/today"
import { NextAction } from "@/presentation/types/next-action"
import { Button } from "@/shared/components/button"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, radii, sizes, spacing } from "@/shared/theme"

interface NextActionCardProps {
  nextAction: NextAction
}

export function NextActionCard({ nextAction }: NextActionCardProps) {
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

      <View style={styles.card}>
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

        {!!nextAction.actionLabel && (
          <Button
            label={nextAction.actionLabel}
            icon={nextAction.kind === "meal" ? Check : undefined}
            isFullWidth
            isLoading={nextAction.isLoading}
            onPress={nextAction.onPress}
          />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    section: {
      gap: spacing[2.5],
    },
    card: {
      gap: spacing[3.5],
      padding: spacing[4],
      borderRadius: radii["2xl"] + spacing[1],
      backgroundColor: theme.colors.surface.card,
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
  }
})

import { Plus } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  DESCRIPTION_LINE_HEIGHT,
  TILE_BORDER_WIDTH,
  TILE_FONT_SIZE,
  TILE_HEIGHT,
  TILE_WIDTH,
  TILES,
  TILES_HEIGHT,
  TILES_WIDTH,
  TITLE_FONT_SIZE,
  TITLE_LINE_HEIGHT,
} from "@/presentation/constants/workout/workout-empty-state"
import { WORKOUT_COPY } from "@/presentation/copies/screens/workout"
import { Button } from "@/shared/components/button"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

interface WorkoutEmptyStateProps {
  onScratch: () => void
  onPlans?: () => void
}

export function WorkoutEmptyState({
  onScratch,
  onPlans,
}: WorkoutEmptyStateProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { emptyPlan } = colors.workout

  return (
    <View style={styles.container}>
      <View
        style={styles.tiles}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {TILES.map(tile => {
          return (
            <View
              key={tile.letter}
              style={[
                styles.tile,
                {
                  left: tile.left,
                  top: tile.top,
                  transform: [{ rotate: `${tile.tilt}deg` }],
                  backgroundColor: tile.isCenter
                    ? emptyPlan.centerBackground
                    : emptyPlan.sideBackground,
                  borderColor: tile.isCenter
                    ? emptyPlan.centerBorder
                    : emptyPlan.sideBorder,
                },
              ]}
            >
              <Text
                style={styles.tileLetter}
                color={
                  tile.isCenter ? emptyPlan.centerText : emptyPlan.sideText
                }
              >
                {tile.letter}
              </Text>
            </View>
          )
        })}
      </View>

      <View style={styles.texts}>
        <Text style={styles.title} accessibilityRole="header">
          {WORKOUT_COPY.empty.title}
        </Text>

        <Text variant="bodyLg" tone="secondary" style={styles.description}>
          {WORKOUT_COPY.empty.description}
        </Text>
      </View>

      <View style={styles.actions}>
        <Button
          label={WORKOUT_COPY.empty.scratch}
          size="lg"
          isFullWidth
          icon={Plus}
          onPress={onScratch}
        />

        {!!onPlans && (
          <Button
            label={WORKOUT_COPY.empty.plans}
            variant="ghost"
            isFullWidth
            onPress={onPlans}
          />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: spacing[6],
    paddingTop: spacing[10],
    paddingHorizontal: spacing[3],
  },
  tiles: {
    width: TILES_WIDTH,
    height: TILES_HEIGHT,
  },
  tile: {
    position: "absolute",
    width: TILE_WIDTH,
    height: TILE_HEIGHT,
    borderRadius: radii.tile,
    borderWidth: TILE_BORDER_WIDTH,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  tileLetter: {
    fontFamily: fonts.extrabold,
    fontSize: TILE_FONT_SIZE,
    lineHeight: TILE_FONT_SIZE + spacing[2],
  },
  texts: {
    alignItems: "center",
    gap: spacing[2],
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_LINE_HEIGHT,
    textAlign: "center",
  },
  description: {
    textAlign: "center",
    lineHeight: DESCRIPTION_LINE_HEIGHT,
  },
  actions: {
    alignSelf: "stretch",
    gap: spacing[1],
  },
})

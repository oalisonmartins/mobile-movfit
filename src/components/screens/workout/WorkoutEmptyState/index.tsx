import { Sparkle } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"
import { WORKOUT_COPY } from "@/copies/screens/workout"

const TILE_WIDTH = 72
const TILE_HEIGHT = 96
const TILE_BORDER_WIDTH = 2
const TILE_FONT_SIZE = 32
const TILES_WIDTH = 200
const TILES_HEIGHT = 116
const SIDE_TILE_OFFSET = 14
const SIDE_TILE_TILT = 8
const TITLE_FONT_SIZE = 26
const TITLE_LINE_HEIGHT = 30
const DESCRIPTION_LINE_HEIGHT = 22

const TILES = [
  {
    letter: "A",
    left: 6,
    top: SIDE_TILE_OFFSET,
    tilt: -SIDE_TILE_TILT,
    isCenter: false,
  },
  { letter: "B", left: 64, top: 0, tilt: 0, isCenter: true },
  {
    letter: "C",
    left: 122,
    top: SIDE_TILE_OFFSET,
    tilt: SIDE_TILE_TILT,
    isCenter: false,
  },
] as const

type Props = {
  description: string
  onGenerate: () => void
  onScratch: () => void
  onPlans?: () => void
}

export const WorkoutEmptyState = ({
  description,
  onGenerate,
  onScratch,
  onPlans,
}: Props) => {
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
        {TILES.map(tile => (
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
              color={tile.isCenter ? emptyPlan.centerText : emptyPlan.sideText}
            >
              {tile.letter}
            </Text>
          </View>
        ))}
      </View>
      <View style={styles.texts}>
        <Text style={styles.title} accessibilityRole="header">
          {WORKOUT_COPY.empty.title}
        </Text>
        <Text variant="bodyLg" tone="secondary" style={styles.description}>
          {description}
        </Text>
      </View>
      <View style={styles.actions}>
        <Button
          label={WORKOUT_COPY.empty.generate}
          size="lg"
          fullWidth
          icon={Sparkle}
          onPress={onGenerate}
        />
        <Button
          label={WORKOUT_COPY.empty.scratch}
          variant="quiet"
          fullWidth
          onPress={onScratch}
        />
        {onPlans ? (
          <Button
            label={WORKOUT_COPY.empty.plans}
            variant="ghost"
            fullWidth
            onPress={onPlans}
          />
        ) : null}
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

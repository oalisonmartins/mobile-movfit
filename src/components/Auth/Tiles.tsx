import { LinearGradient } from "expo-linear-gradient"
import { StyleSheet, View } from "react-native"
import Animated, { ZoomIn } from "react-native-reanimated"
import {
  AUTH_TILES,
  type AuthTile,
  type AuthTilePlacement,
  COMPACT_TILES,
  COMPACT_TILES_SIZE,
  HERO_TILES,
  HERO_TILES_SIZE,
} from "@/constants/auth-tiles"
import { useTheme } from "@/contexts/theme"
import { withAlpha } from "@/utils/colors/with-alpha"
import { Text } from "../Text"

const ENTRANCE_STAGGER = 90
const LABEL_MIN_SIZE = 72
const BORDER_OPACITY = 0.28

interface TileProps {
  tile: AuthTile
  placement: AuthTilePlacement
  index: number
  hasLabel: boolean
}

const Tile = ({ tile, placement, index, hasLabel }: TileProps) => {
  const { colors, gradients, shadows, spacing, sizes } = useTheme()
  const tone = colors.tones[tile.tone]
  const Icon = tile.icon
  const radius = Math.round(placement.size * 0.26)
  const iconSize = Math.round(placement.size * (hasLabel ? 0.24 : 0.42))
  const contentColor = tile.isFeatured ? colors.text.onBrand : tone.ink
  const isLabelVisible = hasLabel && placement.size >= LABEL_MIN_SIZE

  const content = (
    <View style={[styles.content, { padding: isLabelVisible ? spacing[3] : 0 }, !isLabelVisible && styles.centered]}>
      <Icon size={Math.max(iconSize, sizes.icon.sm)} color={contentColor} strokeWidth={2.2} />
      {isLabelVisible ? (
        <Text variant={placement.size > 100 ? "panelTitle" : "label"} color={contentColor}>
          {tile.label}
        </Text>
      ) : null}
    </View>
  )

  return (
    <Animated.View
      entering={ZoomIn.springify()
        .damping(14)
        .delay(index * ENTRANCE_STAGGER)}
      style={[styles.tile, { top: placement.top, left: placement.left }]}
    >
      <View
        style={[
          {
            width: placement.size,
            height: placement.size,
            borderRadius: radius,
            transform: [{ rotate: `${placement.rotation}deg` }],
          },
          tile.isFeatured ? shadows.glow : null,
        ]}
      >
        {tile.isFeatured ? (
          <LinearGradient
            colors={gradients.brand}
            start={gradients.brandAngle.start}
            end={gradients.brandAngle.end}
            style={[styles.fill, { borderRadius: radius }]}
          >
            {content}
          </LinearGradient>
        ) : (
          <View
            style={[
              styles.fill,
              {
                borderRadius: radius,
                borderWidth: 1,
                borderColor: withAlpha(tone.dot, BORDER_OPACITY),
                backgroundColor: tone.soft,
              },
            ]}
          >
            {content}
          </View>
        )}
      </View>
    </Animated.View>
  )
}

interface TilesProps {
  variant: "hero" | "compact"
}

export const Tiles = ({ variant }: TilesProps) => {
  const isHero = variant === "hero"
  const placements = isHero ? HERO_TILES : COMPACT_TILES
  const area = isHero ? HERO_TILES_SIZE : COMPACT_TILES_SIZE

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
      style={{ width: area.width, height: area.height }}
    >
      {placements.map((placement, index) => {
        const tile = AUTH_TILES.find(candidate => candidate.key === placement.key)

        if (!tile) {
          return null
        }

        return <Tile key={tile.key} tile={tile} placement={placement} index={index} hasLabel={isHero} />
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  tile: {
    position: "absolute",
  },
  fill: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
})

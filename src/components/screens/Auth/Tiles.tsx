import { View } from "react-native"
import {
  AUTH_TILES,
  COMPACT_TILES,
  COMPACT_TILES_SIZE,
  HERO_TILES,
  HERO_TILES_SIZE,
} from "@/constants/auth/tiles"
import { Tile } from "./Tile"

type Props = {
  variant: "hero" | "compact"
}

export const Tiles = ({ variant }: Props) => {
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
        const tile = AUTH_TILES.find(
          candidate => candidate.key === placement.key,
        )

        if (!tile) {
          return null
        }

        return (
          <Tile
            key={tile.key}
            tile={tile}
            placement={placement}
            index={index}
            hasLabel={isHero}
          />
        )
      })}
    </View>
  )
}

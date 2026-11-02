import type { LucideIcon } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import type { ToneName } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"

const TILE_SIZE = 32

interface IconTileProps {
  icon: LucideIcon
  tone: ToneName
}

export const IconTile = ({ icon: Icon, tone }: IconTileProps) => {
  const { colors, radii, sizes } = useTheme()
  const toneColors = colors.tones[tone]

  return (
    <View style={[styles.container, { borderRadius: radii.md, backgroundColor: toneColors.soft }]}>
      <Icon size={sizes.icon.sm} color={toneColors.ink} strokeWidth={2.2} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})

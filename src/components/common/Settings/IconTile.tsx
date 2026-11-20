import type { LucideIcon } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { ToneName } from "@/constants/theme"

const TILE_SIZE = 32

type Props = {
  icon: LucideIcon
  tone: ToneName
}

export const IconTile = ({ icon: Icon, tone }: Props) => {
  const {
    theme: { colors, radii, sizes },
  } = useUnistyles()
  const toneColors = colors.tones[tone]

  return (
    <View
      style={[
        styles.container,
        { borderRadius: radii.md, backgroundColor: toneColors.soft },
      ]}
    >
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

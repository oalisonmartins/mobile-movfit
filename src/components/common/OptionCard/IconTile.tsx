import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { sizes, type ToneName } from "@/constants/theme"

const TILE_SIZE = 44
const TILE_RADIUS = 14

type Props = {
  name: IconName
  tone?: ToneName
}

export const IconTile = ({ name, tone = "brand" }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const toneColors = colors.tones[tone]
  const iconColor = tone === "brand" ? colors.text.brand : toneColors.dot

  return (
    <View style={[styles.tile, { backgroundColor: toneColors.soft }]}>
      <Icon name={name} size={sizes.icon.lg} color={iconColor} />
    </View>
  )
}

const styles = StyleSheet.create({
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
})

import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { radii, sizes, type ToneName } from "@/constants/theme"

const BLOCK_SIZE = 52

type Props = {
  name: IconName
  tone: ToneName
}

export const ConfirmIcon = ({ name, tone }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const toneColors = colors.tones[tone]
  const iconColor = tone === "brand" ? colors.text.brand : toneColors.dot

  return (
    <View style={[styles.block, { backgroundColor: toneColors.soft }]}>
      <Icon name={name} size={sizes.icon.xl} color={iconColor} />
    </View>
  )
}

const styles = StyleSheet.create({
  block: {
    width: BLOCK_SIZE,
    height: BLOCK_SIZE,
    borderRadius: radii.tile,
    alignItems: "center",
    justifyContent: "center",
  },
})

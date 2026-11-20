import { Image } from "expo-image"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import type { ToneName } from "@/constants/theme"
import type { Food } from "@/types/diet"

const THUMB_SIZE = 44

const THUMB_TONES: ToneName[] = ["brand", "info", "success", "warning", "pink"]

const getThumbTone = (name: string) =>
  THUMB_TONES[
    Array.from(name).reduce(
      (total, character) => total + (character.codePointAt(0) ?? 0),
      0,
    ) % THUMB_TONES.length
  ]

type Props = {
  food: Food
}

export const FoodThumb = ({ food }: Props) => {
  const {
    theme: { colors, radii },
  } = useUnistyles()
  const tone = colors.tones[getThumbTone(food.name)]

  return (
    <View
      style={[
        styles.container,
        { borderRadius: radii.lg, backgroundColor: tone.soft },
      ]}
    >
      {food.coverImageUrl ? (
        <Image
          source={{ uri: food.coverImageUrl }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={150}
          accessibilityIgnoresInvertColors
        />
      ) : (
        <Text variant="panelTitle" color={tone.ink}>
          {food.name.charAt(0).toUpperCase()}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
})

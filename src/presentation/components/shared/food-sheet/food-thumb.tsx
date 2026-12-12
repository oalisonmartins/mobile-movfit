import { Image } from "expo-image"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { THUMB_SIZE, THUMB_TONES } from "@/constants/food-sheet"
import { radii } from "@/constants/theme"
import type { Food } from "@/domain/types/diet"
import { Text } from "@/presentation/components/shared/text"

const getThumbTone = (name: string) =>
  THUMB_TONES[
    Array.from(name).reduce(
      (total, character) => total + (character.codePointAt(0) ?? 0),
      0,
    ) % THUMB_TONES.length
  ]

interface FoodThumbProps {
  food: Food
}

export const FoodThumb = ({ food }: FoodThumbProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const tone = colors.tones[getThumbTone(food.name)]

  return (
    <View style={[styles.container, { backgroundColor: tone.soft }]}>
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
    borderRadius: radii.lg,
  },
})

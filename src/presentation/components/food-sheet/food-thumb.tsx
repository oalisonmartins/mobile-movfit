import { Image } from "expo-image"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { THUMB_SIZE, THUMB_TONES } from "@/presentation/constants/food-sheet"
import { Text } from "@/shared/components/text"
import type { Food } from "@/shared/contracts/diet"
import { radii } from "@/shared/theme"

function getThumbTone(name: string) {
  return THUMB_TONES[
    Array.from(name).reduce((total, character) => {
      return total + (character.codePointAt(0) ?? 0)
    }, 0) % THUMB_TONES.length
  ]
}

interface FoodThumbProps {
  food: Food
}

export function FoodThumb({ food }: FoodThumbProps) {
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

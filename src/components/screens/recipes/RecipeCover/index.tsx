import { Image } from "expo-image"
import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import {
  isRecipeCategory,
  RECIPE_CATEGORY_VISUALS,
  UNCATEGORIZED_RECIPE_VISUAL,
} from "@/constants/recipe-categories"

type Props = {
  imageUrl: string | null
  category: string | null
  height: number
  iconSize: number
  children?: ReactNode
}

export const RecipeCover = ({
  imageUrl,
  category,
  height,
  iconSize,
  children,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const visual = isRecipeCategory(category)
    ? RECIPE_CATEGORY_VISUALS[category]
    : UNCATEGORIZED_RECIPE_VISUAL
  const tone = colors.tones[visual.tone]

  return (
    <View
      style={[styles.cover, { height, backgroundColor: tone.soft }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
      ) : (
        <Icon name={visual.icon} size={iconSize} color={tone.dot} />
      )}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  cover: {
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
})

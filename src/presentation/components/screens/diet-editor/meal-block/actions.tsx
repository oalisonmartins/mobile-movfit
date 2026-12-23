import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BORDER_WIDTH,
  BUTTON_HEIGHT,
  ICON_SIZE,
} from "@/presentation/constants/diet-editor/meal-block"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { motion, radii, spacing } from "@/shared/theme"
import type { IconName } from "@/shared/types/icon"

interface ActionsProps {
  mealName: string
  hasItems: boolean
  onAddFood: () => void
  onAddRecipe: () => void
}

export function Actions({
  mealName,
  hasItems,
  onAddFood,
  onAddRecipe,
}: ActionsProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietEditor } = colors

  function renderButton(
    icon: IconName,
    label: string,
    accessibilityLabel: string,
    onPress: () => void,
  ) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => {
          return [
            styles.button,
            { borderColor: dietEditor.dashedBorder },
            pressed && styles.pressed,
          ]
        }}
      >
        <Icon name={icon} size={ICON_SIZE} color={dietEditor.dashedIcon} />

        <Text variant="label" color={dietEditor.dashedText}>
          {label}
        </Text>
      </Pressable>
    )
  }

  return (
    <View
      style={[
        styles.container,
        hasItems && { borderTopWidth: 1, borderTopColor: dietEditor.divider },
      ]}
    >
      {renderButton(
        "plus",
        DIET_EDITOR_COPY.addFood,
        DIET_EDITOR_COPY.describeAddFood(mealName),
        onAddFood,
      )}

      {renderButton(
        "book",
        DIET_EDITOR_COPY.addRecipe,
        DIET_EDITOR_COPY.describeAddRecipe(mealName),
        onAddRecipe,
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[2],
    paddingTop: spacing[2],
    paddingBottom: spacing[3],
  },
  button: {
    flex: 1,
    height: BUTTON_HEIGHT,
    borderRadius: radii.full,
    borderWidth: BORDER_WIDTH,
    borderStyle: "dashed",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[1.5],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})

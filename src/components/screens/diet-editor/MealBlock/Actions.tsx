import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { motion, radii, spacing } from "@/constants/theme"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"

const BUTTON_HEIGHT = 40
const BORDER_WIDTH = 1.5
const ICON_SIZE = 15

type Props = {
  mealName: string
  hasItems: boolean
  onAddFood: () => void
  onAddRecipe: () => void
}

export const Actions = ({
  mealName,
  hasItems,
  onAddFood,
  onAddRecipe,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietEditor } = colors

  const renderButton = (
    icon: IconName,
    label: string,
    accessibilityLabel: string,
    onPress: () => void,
  ) => (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.button,
        { borderColor: dietEditor.dashedBorder },
        pressed && styles.pressed,
      ]}
    >
      <Icon name={icon} size={ICON_SIZE} color={dietEditor.dashedIcon} />
      <Text variant="label" color={dietEditor.dashedText}>
        {label}
      </Text>
    </Pressable>
  )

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

import { Pressable, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { CheckIndicator } from "./CheckIndicator"
import { RadioIndicator } from "./RadioIndicator"
import { styles } from "./styles"

type Props = {
  label: string
  description?: string
  selected: boolean
  onPress: () => void
  mode?: "single" | "multi"
}

export const ChoiceCard = ({
  label,
  description,
  selected,
  onPress,
  mode = "single",
}: Props) => {
  const {
    theme: {
      colors: { choice },
    },
  } = useUnistyles()

  const isSingle = mode === "single"

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={isSingle ? "radio" : "checkbox"}
      accessibilityState={isSingle ? { selected } : { checked: selected }}
      style={({ pressed }) => [
        styles.container,
        {
          borderColor: selected ? choice.selectedBorder : choice.border,
          backgroundColor: selected
            ? choice.selectedBackground
            : choice.background,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.text}>
        <Text
          variant="bodyStrong"
          color={selected ? choice.selectedLabel : choice.label}
        >
          {label}
        </Text>
        {description ? (
          <Text
            variant="caption"
            color={choice.description}
            style={styles.description}
          >
            {description}
          </Text>
        ) : null}
      </View>
      {isSingle ? (
        <RadioIndicator selected={selected} />
      ) : (
        <CheckIndicator selected={selected} />
      )}
    </Pressable>
  )
}

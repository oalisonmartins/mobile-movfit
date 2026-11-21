import { StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { useOptionCard } from "./context"

type Props = {
  children: string
}

export const Description = ({ children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { isSelected, layout } = useOptionCard()

  if (layout === "compact") {
    return (
      <Text
        variant="caption"
        color={isSelected ? colors.palette.brandInk : colors.text.muted}
        style={styles.compact}
      >
        {children}
      </Text>
    )
  }

  if (layout === "row") {
    return (
      <Text variant="sm" tone="muted">
        {children}
      </Text>
    )
  }

  return (
    <Text variant="sm" tone="secondary">
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  compact: {
    textAlign: "center",
  },
})

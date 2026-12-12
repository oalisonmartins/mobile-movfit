import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"
import { useOptionCard } from "./context"

interface DescriptionProps {
  children: string
}

export const Description = ({ children }: DescriptionProps) => {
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

import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { useOptionCard } from "@/shared/hooks/components/use-option-card"
import { fontSize } from "@/shared/theme"

interface TitleProps {
  children: string
}

export function Title({ children }: TitleProps) {
  const { layout } = useOptionCard()

  return (
    <Text
      variant={layout === "row" ? "bodyStrong" : "panelTitle"}
      tone="primary"
      style={styles[layout]}
      numberOfLines={2}
    >
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  tile: {
    marginTop: "auto",
  },
  compact: {
    fontSize: fontSize.md,
    textAlign: "center",
  },
  row: {
    fontSize: fontSize.md,
  },
})

import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/components/shared/text"
import { fontSize } from "@/constants/theme"
import { useOptionCard } from "./context"

interface TitleProps {
  children: string
}

export const Title = ({ children }: TitleProps) => {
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

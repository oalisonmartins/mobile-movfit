import { StyleSheet } from "react-native"
import { Text } from "@/components/common/Text"
import { fontSize } from "@/constants/theme"
import { useOptionCard } from "./context"

type Props = {
  children: string
}

export const Title = ({ children }: Props) => {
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

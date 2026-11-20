import { StyleSheet } from "react-native"
import { Text } from "@/components/common/Text"
import { fontSize } from "@/constants/theme"
import { useOptionCard } from "./context"

type Props = {
  children: string
}

export const Title = ({ children }: Props) => {
  const { layout } = useOptionCard()
  const isTile = layout === "tile"

  return (
    <Text
      variant="panelTitle"
      tone="primary"
      style={isTile ? styles.tile : styles.compact}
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
})

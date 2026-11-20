import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BrandMark } from "@/components/common/BrandMark"
import { Text } from "@/components/common/Text"
import { useShareCard } from "./context"

const BRAND_MARK_HEIGHT = 25

type Props = {
  letter: string | null
  name: string
}

export const Header = ({ letter, name }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { tokens, textStyle } = useShareCard()

  return (
    <View style={[styles.container, { gap: spacing[3] }]}>
      <View style={[styles.texts, { gap: spacing[0.5] }]}>
        <Text variant="overline" color={tokens.accent} style={textStyle}>
          {letter ? `Treino ${letter} · concluído` : "Treino concluído"}
        </Text>
        <Text variant="sectionTitle" color={tokens.title} style={textStyle}>
          {name}
        </Text>
      </View>
      <BrandMark
        variant="symbol"
        height={BRAND_MARK_HEIGHT}
        color={tokens.accent}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  texts: {
    flex: 1,
  },
})

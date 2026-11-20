import { useNavigation } from "expo-router"
import { ChevronLeft } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { Tiles } from "./Tiles"

type Props = {
  title: string
  subtitle: string
}

export const Header = ({ title, subtitle }: Props) => {
  const {
    theme: { sizes, spacing },
  } = useUnistyles()
  const navigation = useNavigation()
  const canGoBack = navigation.canGoBack()

  return (
    <View style={{ paddingHorizontal: sizes.screen.paddingX, gap: spacing[4] }}>
      <View style={styles.navigation}>
        <View>
          {canGoBack ? (
            <IconButton
              icon={ChevronLeft}
              onPress={() => navigation.goBack()}
              accessibilityLabel="Voltar"
            />
          ) : null}
        </View>
        <Tiles variant="compact" />
      </View>

      <View style={{ gap: spacing[2] }}>
        <Text variant="pageTitle" accessibilityRole="header">
          {title}
        </Text>
        <Text variant="bodyLg" tone="muted">
          {subtitle}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  navigation: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
})

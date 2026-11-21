import { useNavigation } from "expo-router"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { sizes, spacing } from "@/constants/theme"

type Props = {
  title: string
  subtitle: string
  backLabel?: string
}

export const Header = ({ title, subtitle, backLabel = "Voltar" }: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const navigation = useNavigation()
  const canGoBack = navigation.canGoBack()

  return (
    <View style={styles.container}>
      <View style={styles.navigation}>
        {canGoBack ? (
          <Pressable
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel={backLabel}
            style={({ pressed }) => [
              styles.backButton,
              { opacity: pressed ? motion.pressedOpacity : 1 },
            ]}
          >
            <Icon
              name="chevronLeft"
              size={sizes.icon.xl}
              color={colors.text.primary}
            />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.texts}>
        <Text variant="pageTitle" accessibilityRole="header">
          {title}
        </Text>
        <Text variant="bodyLg" tone="secondary">
          {subtitle}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1],
  },
  navigation: {
    minHeight: sizes.minTouch,
    paddingHorizontal: spacing[2],
    flexDirection: "row",
  },
  backButton: {
    width: sizes.minTouch,
    height: sizes.minTouch,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    gap: spacing[1.5],
    paddingHorizontal: sizes.screen.paddingX + spacing[1],
  },
})

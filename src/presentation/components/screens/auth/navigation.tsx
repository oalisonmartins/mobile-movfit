import { useNavigation } from "expo-router"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { CLOSE_ICON_SIZE } from "@/constants/auth/navigation"
import { sizes, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"

interface NavigationProps {
  backLabel?: string
  closeLabel?: string
  onClose?: () => void
}

export const Navigation = ({
  backLabel = "Voltar",
  closeLabel = "Fechar",
  onClose,
}: NavigationProps) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const navigation = useNavigation()
  const canGoBack = navigation.canGoBack()
  const hasButton = Boolean(onClose) || canGoBack

  return (
    <View style={styles.container}>
      {hasButton && (
        <Pressable
          onPress={onClose ?? (() => navigation.goBack())}
          accessibilityRole="button"
          accessibilityLabel={onClose ? closeLabel : backLabel}
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? motion.pressedOpacity : 1 },
          ]}
        >
          <Icon
            name={onClose ? "close" : "chevronLeft"}
            size={onClose ? CLOSE_ICON_SIZE : sizes.icon.xl}
            color={colors.text.primary}
          />
        </Pressable>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    minHeight: sizes.minTouch,
    paddingHorizontal: spacing[2],
    flexDirection: "row",
  },
  button: {
    width: sizes.minTouch,
    height: sizes.minTouch,
    alignItems: "center",
    justifyContent: "center",
  },
})

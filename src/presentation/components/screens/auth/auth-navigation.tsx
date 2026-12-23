import { useNavigation } from "expo-router"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { CLOSE_ICON_SIZE } from "@/presentation/constants/auth/navigation"
import { Icon } from "@/shared/components/icon"

interface AuthNavigationProps {
  backLabel?: string
  closeLabel?: string
  onClose?: () => void
}

export function AuthNavigation({
  backLabel = "Voltar",
  closeLabel = "Fechar",
  onClose,
}: AuthNavigationProps) {
  const {
    theme: { colors, motion, sizes },
  } = useUnistyles()

  const navigation = useNavigation()
  const canGoBack = navigation.canGoBack()
  const hasButton = Boolean(onClose) || canGoBack

  return (
    <View style={styles.container}>
      {hasButton && (
        <Pressable
          onPress={
            onClose ??
            (() => {
              navigation.goBack()
            })
          }
          accessibilityRole="button"
          accessibilityLabel={onClose ? closeLabel : backLabel}
          style={({ pressed }) => {
            return [
              styles.button,
              { opacity: pressed ? motion.pressedOpacity : 1 },
            ]
          }}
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

const styles = StyleSheet.create(theme => {
  return {
    container: {
      minHeight: theme.sizes.minTouch,
      paddingHorizontal: theme.spacing[2],
      flexDirection: "row",
    },
    button: {
      width: theme.sizes.minTouch,
      height: theme.sizes.minTouch,
      alignItems: "center",
      justifyContent: "center",
    },
  }
})

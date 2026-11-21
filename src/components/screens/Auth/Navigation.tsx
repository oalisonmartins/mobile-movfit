import { useNavigation } from "expo-router"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { sizes, spacing } from "@/constants/theme"

const CLOSE_ICON_SIZE = 22

type Props = {
  backLabel?: string
  closeLabel?: string
  onClose?: () => void
}

export const Navigation = ({
  backLabel = "Voltar",
  closeLabel = "Fechar",
  onClose,
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const navigation = useNavigation()
  const canGoBack = navigation.canGoBack()
  const hasButton = Boolean(onClose) || canGoBack

  return (
    <View style={styles.container}>
      {hasButton ? (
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
      ) : null}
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

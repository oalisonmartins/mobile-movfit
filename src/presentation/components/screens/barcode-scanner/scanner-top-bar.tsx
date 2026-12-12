import { Pressable, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { motion, radii, sizes, spacing } from "@/constants/theme"
import { Icon, type IconName } from "@/presentation/components/shared/icon"
import { BARCODE_SCANNER_COPY } from "@/presentation/copies/screens/barcode-scanner"

interface ScannerTopBarProps {
  isTorchOn: boolean
  canUseTorch: boolean
  onClose: () => void
  onToggleTorch: () => void
}

export const ScannerTopBar = ({
  isTorchOn,
  canUseTorch,
  onClose,
  onToggleTorch,
}: ScannerTopBarProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { scanner } = colors

  const renderButton = (
    icon: IconName,
    accessibilityLabel: string,
    onPress: () => void,
    isPressed?: boolean,
  ) => (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={
        isPressed === undefined ? undefined : { selected: isPressed }
      }
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: scanner.button },
        pressed && styles.pressed,
      ]}
    >
      <Icon name={icon} size={sizes.icon.lg} color={scanner.text} />
    </Pressable>
  )

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing[3] }]}>
      {renderButton("close", BARCODE_SCANNER_COPY.close, onClose)}

      {canUseTorch &&
        renderButton(
          "zap",
          isTorchOn
            ? BARCODE_SCANNER_COPY.torchOff
            : BARCODE_SCANNER_COPY.torchOn,
          onToggleTorch,
          isTorchOn,
        )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: spacing[2],
    right: spacing[2],
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    width: sizes.minTouch,
    height: sizes.minTouch,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})

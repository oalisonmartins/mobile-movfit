import { ActivityIndicator, Pressable, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  OUTLINE_HEIGHT,
  TEXT_ACTION_HEIGHT,
  TITLE_FONT_SIZE,
} from "@/presentation/constants/barcode-scanner/scanner-footer"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, sizes, spacing } from "@/shared/theme"

type Action = {
  key: string
  label: string
  variant: "outline" | "text"
  onPress: () => void
}

interface ScannerFooterProps {
  title: string
  description: string
  isBusy: boolean
  actions: Action[]
}

export function ScannerFooter({
  title,
  description,
  isBusy,
  actions,
}: ScannerFooterProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { scanner } = colors

  return (
    <View
      style={[styles.container, { paddingBottom: insets.bottom + spacing[6] }]}
    >
      <View style={styles.texts} accessibilityLiveRegion="polite">
        {isBusy && <ActivityIndicator color={scanner.text} />}

        <Text
          style={styles.title}
          color={scanner.text}
          accessibilityRole="header"
        >
          {title}
        </Text>

        <Text variant="sm" color={scanner.mutedText} style={styles.description}>
          {description}
        </Text>
      </View>

      <View style={styles.actions}>
        {actions.map(action => {
          return (
            <Pressable
              key={action.key}
              onPress={action.onPress}
              accessibilityRole="button"
              style={({ pressed }) => {
                return [
                  action.variant === "outline"
                    ? [
                        styles.outline,
                        {
                          backgroundColor: scanner.button,
                          borderColor: scanner.buttonBorder,
                        },
                      ]
                    : styles.textAction,
                  pressed && styles.pressed,
                ]
              }}
            >
              <Text variant="bodyStrong" color={scanner.text}>
                {action.label}
              </Text>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: spacing[4],
    paddingTop: spacing[5],
  },
  texts: {
    alignItems: "center",
    gap: spacing[1.5],
    paddingHorizontal: spacing[2],
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
    textAlign: "center",
  },
  description: {
    textAlign: "center",
  },
  actions: {
    gap: spacing[2.5],
  },
  outline: {
    height: OUTLINE_HEIGHT,
    borderRadius: radii.full,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  textAction: {
    height: TEXT_ACTION_HEIGHT,
    minHeight: sizes.minTouch,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})

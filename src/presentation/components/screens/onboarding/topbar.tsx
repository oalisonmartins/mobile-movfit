import { Pressable, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ONBOARDING_ACTIONS_COPY } from "@/presentation/copies/screens/onboarding"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { sizes, spacing } from "@/shared/theme"
import { StepProgress } from "./step-progress"

interface TopbarProps {
  step: number
  isBackDisabled?: boolean
  onBack: () => void
  onSignout: () => void
}

export function Topbar({
  step,
  isBackDisabled = false,
  onBack,
  onSignout,
}: TopbarProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const canGoBack = step > 0

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing[3] }]}>
      <View style={styles.side}>
        {canGoBack && (
          <Pressable
            onPress={onBack}
            disabled={isBackDisabled}
            accessibilityRole="button"
            accessibilityLabel={ONBOARDING_ACTIONS_COPY.back}
            accessibilityState={{ disabled: isBackDisabled }}
            style={({ pressed }) => {
              return [
                styles.button,
                { opacity: pressed ? motion.pressedOpacity : 1 },
              ]
            }}
          >
            <Icon
              name="chevronLeft"
              size={sizes.icon.xl}
              color={colors.text.primary}
            />
          </Pressable>
        )}
      </View>

      <StepProgress step={step} />

      <Pressable
        onPress={onSignout}
        accessibilityRole="button"
        accessibilityLabel={ONBOARDING_ACTIONS_COPY.signoutAccessibilityLabel}
        style={({ pressed }) => {
          return [
            styles.signout,
            { opacity: pressed ? motion.pressedOpacity : 1 },
          ]
        }}
      >
        <Text variant="bodyStrong" tone="muted">
          {ONBOARDING_ACTIONS_COPY.signout}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[2],
      paddingHorizontal: spacing[2],
      backgroundColor: theme.colors.surface.background,
    },
    side: {
      width: sizes.minTouch,
      height: sizes.minTouch,
    },
    button: {
      width: sizes.minTouch,
      height: sizes.minTouch,
      alignItems: "center",
      justifyContent: "center",
    },
    signout: {
      height: sizes.minTouch,
      paddingHorizontal: spacing[2.5],
      justifyContent: "center",
    },
  }
})

import { ChevronLeft } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { ONBOARDING_STEPS } from "@/constants/onboarding"

type Props = {
  step: number
  isBackDisabled?: boolean
  onBack: () => void
  onSignout: () => void
}

export const Topbar = ({
  step,
  isBackDisabled = false,
  onBack,
  onSignout,
}: Props) => {
  const {
    theme: { colors, radii, sizes, spacing, motion },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const total = ONBOARDING_STEPS.length

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[3],
          paddingTop: insets.top + spacing[2],
          paddingBottom: spacing[2],
          paddingHorizontal: spacing[3],
          backgroundColor: colors.surface.glass,
        },
      ]}
    >
      <View style={{ width: sizes.iconButton }}>
        {step > 0 ? (
          <IconButton
            icon={ChevronLeft}
            tone="ghost"
            onPress={isBackDisabled ? undefined : onBack}
            accessibilityLabel="Voltar ao passo anterior"
          />
        ) : null}
      </View>

      <View
        accessibilityRole="progressbar"
        accessibilityLabel={`Passo ${step + 1} de ${total}: ${ONBOARDING_STEPS[step]}`}
        accessibilityValue={{ min: 1, max: total, now: step + 1 }}
        style={[styles.progress, { gap: spacing[1.5] }]}
      >
        {ONBOARDING_STEPS.map((label, index) => (
          <View
            key={label}
            style={[
              styles.segment,
              {
                height: sizes.progress.heightSm,
                borderRadius: radii.full,
                backgroundColor:
                  index <= step
                    ? colors.onboarding.stepDone
                    : colors.onboarding.stepPending,
              },
            ]}
          />
        ))}
      </View>

      <Pressable
        onPress={onSignout}
        accessibilityRole="button"
        accessibilityLabel="Sair da conta"
        hitSlop={spacing[2]}
        style={({ pressed }) => [
          styles.signout,
          {
            minWidth: sizes.iconButton,
            minHeight: sizes.iconButton,
            opacity: pressed ? motion.pressedOpacity : 1,
          },
        ]}
      >
        <Text variant="label" tone="muted">
          Sair
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  progress: {
    flex: 1,
    flexDirection: "row",
  },
  segment: {
    flex: 1,
  },
  signout: {
    alignItems: "center",
    justifyContent: "center",
  },
})

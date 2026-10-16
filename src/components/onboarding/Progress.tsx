import { View } from "react-native"

import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"

export const WIZARD_STEPS = ["Perfil", "Dieta", "Treino", "Medidas", "Resumo"]

export function WizardProgress({ current }: { current: number }) {
  const { colors, spacing, sizes, radii } = useTheme()
  const o = colors.onboarding
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={`Passo ${Math.min(current + 1, WIZARD_STEPS.length)} de ${WIZARD_STEPS.length}`}
      style={{ flexDirection: "row", gap: spacing[1.5] }}
    >
      {WIZARD_STEPS.map((label, i) => {
        const done = i <= current
        return (
          <View key={label} style={{ flex: 1, gap: spacing[1.5] }}>
            <View
              style={{
                height: sizes.progress.heightSm,
                borderRadius: radii.full,
                backgroundColor: done ? o.stepDone : o.stepPending,
              }}
            />
            <Text variant="micro" color={done ? o.stepLabelDone : o.stepLabelPending} numberOfLines={1}>
              {label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}

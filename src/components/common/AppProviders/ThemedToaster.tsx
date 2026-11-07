import { Toaster } from "sonner-native"
import { useTheme } from "@/contexts/theme"

export const ThemedToaster = () => {
  const { colors, scheme, motion, radii, fonts, typography } = useTheme()
  const t = colors.toast
  return (
    <Toaster
      theme={scheme}
      position="top-center"
      duration={motion.toast}
      maxFontSizeMultiplier={1.4}
      toastOptions={{
        style: { backgroundColor: t.background, borderColor: t.border, borderWidth: 1, borderRadius: radii.card },
        titleStyle: { ...typography.bodyStrong, color: t.text, fontFamily: fonts.bold },
        descriptionStyle: { ...typography.caption, color: colors.text.muted },
        actionButtonStyle: { backgroundColor: t.action.background, borderRadius: radii.full },
        actionButtonTextStyle: { ...typography.label, color: t.action.text },
      }}
    />
  )
}

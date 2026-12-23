import { useUnistyles } from "react-native-unistyles"
import { Toaster } from "sonner-native"
import { TOAST_MIN_HEIGHT } from "@/shared/constants/toast"
import { ToastIcon } from "./toast-icon"

export function ThemedToaster() {
  const {
    theme: {
      colors,
      scheme,
      motion,
      radii,
      fonts,
      typography,
      shadows,
      spacing,
    },
  } = useUnistyles()
  const toastColors = colors.toast

  return (
    <Toaster
      theme={scheme}
      position="top-center"
      duration={motion.toast}
      visibleToasts={1}
      maxFontSizeMultiplier={1.4}
      icons={{
        success: <ToastIcon kind="success" />,
        error: <ToastIcon kind="error" />,
        info: <ToastIcon kind="info" />,
        warning: <ToastIcon kind="warning" />,
      }}
      toastOptions={{
        style: {
          minHeight: TOAST_MIN_HEIGHT,
          paddingVertical: spacing[2],
          paddingLeft: spacing[3],
          paddingRight: spacing[2],
          backgroundColor: toastColors.background,
          borderWidth: 0,
          borderRadius: radii.tile,
          ...shadows.cardHover,
        },
        titleStyle: {
          ...typography.body,
          color: toastColors.text,
          fontFamily: fonts.semibold,
        },
        descriptionStyle: { ...typography.caption, color: colors.text.muted },
        actionButtonStyle: {
          backgroundColor: toastColors.action.background,
          borderRadius: radii.full,
        },
        actionButtonTextStyle: {
          ...typography.label,
          color: toastColors.action.text,
        },
      }}
    />
  )
}

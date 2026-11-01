import type { ReactNode } from "react"
import { KeyboardAwareScrollView } from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useTheme } from "@/contexts/theme"
import { useWorkoutSessionStore } from "@/stores/workout"

const REST_BAR_SPACE = 104
const KEYBOARD_BOTTOM_OFFSET = 24

interface ContentProps {
  children: ReactNode
}

export const Content = ({ children }: ContentProps) => {
  const { sizes } = useTheme()
  const insets = useSafeAreaInsets()
  const hasRestPanel = useWorkoutSessionStore(state => state.restTimer !== null || state.isRestPromptVisible)

  return (
    <KeyboardAwareScrollView
      keyboardShouldPersistTaps="handled"
      bottomOffset={KEYBOARD_BOTTOM_OFFSET}
      contentContainerStyle={{
        padding: sizes.screen.paddingX,
        gap: sizes.screen.sectionGap,
        paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom + (hasRestPanel ? REST_BAR_SPACE : 0),
      }}
    >
      {children}
    </KeyboardAwareScrollView>
  )
}

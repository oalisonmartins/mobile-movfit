import type { ReactNode } from "react"
import { KeyboardAwareScrollView } from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { useWorkoutSession } from "@/stores/workout-session"

const REST_BAR_SPACE = 104
const KEYBOARD_BOTTOM_OFFSET = 24

type Props = {
  children: ReactNode
}

export const Content = ({ children }: Props) => {
  const {
    theme: { sizes },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const hasRestPanel = useWorkoutSession(
    ({ state }) => state.restTimer !== null || state.isRestPromptVisible,
  )

  return (
    <KeyboardAwareScrollView
      keyboardShouldPersistTaps="handled"
      bottomOffset={KEYBOARD_BOTTOM_OFFSET}
      contentContainerStyle={{
        padding: sizes.screen.paddingX,
        gap: sizes.screen.sectionGap,
        paddingBottom:
          sizes.screen.contentBottomWithFooter +
          insets.bottom +
          (hasRestPanel ? REST_BAR_SPACE : 0),
      }}
    >
      {children}
    </KeyboardAwareScrollView>
  )
}

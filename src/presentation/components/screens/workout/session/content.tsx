import type { ReactNode } from "react"
import { KeyboardAwareScrollView } from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { useWorkoutSession } from "@/application/stores/workout-session"
import {
  KEYBOARD_BOTTOM_OFFSET,
  REST_BAR_SPACE,
} from "@/presentation/constants/workout/session/content"

interface ContentProps {
  children: ReactNode
}

export function Content({ children }: ContentProps) {
  const {
    theme: { sizes },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const hasRestPanel = useWorkoutSession(({ state }) => {
    return state.restTimer !== null || state.isRestPromptVisible
  })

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

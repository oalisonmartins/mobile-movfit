import { useUnistyles } from "react-native-unistyles"
import type { ButtonVariant } from "@/shared/components/button/types"

type Params = {
  variant: ButtonVariant
  isBlocked: boolean
}

export function useContentColor({ variant, isBlocked }: Params) {
  const {
    theme: { colors },
  } = useUnistyles()

  return isBlocked ? colors.disabled.text : colors.button[variant].text
}

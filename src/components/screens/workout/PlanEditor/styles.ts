import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"

export const usePlanEditorStyles = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()

  return {
    container: { flex: 1, backgroundColor: colors.surface.background },
    content: {
      padding: sizes.screen.paddingX,
      gap: sizes.screen.sectionGap,
      paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
    },
    week: { gap: spacing[2] },
    weekIntro: { gap: spacing[0.5] },
    dayFields: { flexDirection: "row", gap: spacing[3] },
    nameField: { flex: 3 },
    minutesField: { flex: 2 },
    grow: { flex: 1 },
  } as const
}

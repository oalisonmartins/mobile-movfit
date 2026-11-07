import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"

export const useDietEditorStyles = () => {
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
    intro: { gap: spacing[1] },
    options: { gap: spacing[2] },
    totals: { flexDirection: "row", gap: spacing[2.5] },
    timeField: { width: "50%" },
    links: { flexDirection: "row", gap: spacing[4], flexWrap: "wrap" },
    grow: { flex: 1 },
  } as const
}

import { Archive, Trash2 } from "lucide-react-native"
import { View } from "react-native"
import { RECIPE_DETAIL_COPY } from "@/presentation/copies/screens/recipe-detail"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { SettingsRow } from "@/shared/components/settings/settings-row"

interface RecipeMenuSheetProps {
  isVisible: boolean
  title: string
  onArchive: () => void
  onRemove: () => void
  onClose: () => void
  onDismiss?: () => void
}

export function RecipeMenuSheet({
  isVisible,
  title,
  onArchive,
  onRemove,
  onClose,
  onDismiss,
}: RecipeMenuSheetProps) {
  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      onDismiss={onDismiss}
      title={title}
    >
      <View>
        <SettingsRow
          isFirst
          icon={Archive}
          tone="neutral"
          label={RECIPE_DETAIL_COPY.menu.archive}
          description={RECIPE_DETAIL_COPY.menu.archiveHint}
          onPress={onArchive}
        />

        <SettingsRow
          icon={Trash2}
          isDestructive
          label={RECIPE_DETAIL_COPY.menu.remove}
          onPress={onRemove}
        />
      </View>
    </BottomSheet>
  )
}

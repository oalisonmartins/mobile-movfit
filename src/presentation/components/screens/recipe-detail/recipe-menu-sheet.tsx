import { Archive, Trash2 } from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Settings } from "@/presentation/components/shared/settings"
import { RECIPE_DETAIL_COPY } from "@/presentation/copies/screens/recipe-detail"

const { menu: COPY } = RECIPE_DETAIL_COPY

interface RecipeMenuSheetProps {
  isVisible: boolean
  title: string
  onArchive: () => void
  onRemove: () => void
  onClose: () => void
  onDismiss?: () => void
}

export const RecipeMenuSheet = ({
  isVisible,
  title,
  onArchive,
  onRemove,
  onClose,
  onDismiss,
}: RecipeMenuSheetProps) => (
  <BottomSheet
    isVisible={isVisible}
    onClose={onClose}
    onDismiss={onDismiss}
    title={title}
  >
    <View>
      <Settings.Row
        isFirst
        icon={Archive}
        tone="neutral"
        label={COPY.archive}
        description={COPY.archiveHint}
        onPress={onArchive}
      />

      <Settings.Row
        icon={Trash2}
        isDestructive
        label={COPY.remove}
        onPress={onRemove}
      />
    </View>
  </BottomSheet>
)

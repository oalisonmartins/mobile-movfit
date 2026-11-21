import { Archive, Trash2 } from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Settings } from "@/components/common/Settings"
import { RECIPE_DETAIL_COPY } from "@/copies/screens/recipe-detail"

const { menu: COPY } = RECIPE_DETAIL_COPY

type Props = {
  visible: boolean
  title: string
  onArchive: () => void
  onRemove: () => void
  onClose: () => void
  onDismiss?: () => void
}

export const RecipeMenuSheet = ({
  visible,
  title,
  onArchive,
  onRemove,
  onClose,
  onDismiss,
}: Props) => (
  <BottomSheet
    visible={visible}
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

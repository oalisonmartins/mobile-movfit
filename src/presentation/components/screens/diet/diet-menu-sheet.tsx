import { Folder, Pause, Pencil, SlidersHorizontal } from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Settings } from "@/presentation/components/shared/settings"
import { DIET_COPY } from "@/presentation/copies/screens/diet"

const { menu: COPY } = DIET_COPY

interface DietMenuSheetProps {
  isVisible: boolean
  title: string
  description: string
  onClose: () => void
  onEdit: () => void
  onOpenHistory: () => void
  onOpenPreferences: () => void
  onDeactivate: () => void
  onDismiss?: () => void
}

export const DietMenuSheet = ({
  isVisible,
  title,
  description,
  onClose,
  onEdit,
  onOpenHistory,
  onOpenPreferences,
  onDeactivate,
  onDismiss,
}: DietMenuSheetProps) => (
  <BottomSheet
    isVisible={isVisible}
    onClose={onClose}
    onDismiss={onDismiss}
    title={title}
    description={description}
  >
    <View accessibilityLabel={COPY.label}>
      <Settings.Row
        isFirst
        icon={Pencil}
        tone="success"
        label={COPY.edit}
        onPress={onEdit}
      />

      <Settings.Row
        icon={Folder}
        tone="success"
        label={COPY.history}
        onPress={onOpenHistory}
      />

      <Settings.Row
        icon={SlidersHorizontal}
        tone="success"
        label={COPY.preferences}
        onPress={onOpenPreferences}
      />

      <Settings.Row
        icon={Pause}
        isDestructive
        label={COPY.deactivate}
        onPress={onDeactivate}
      />
    </View>
  </BottomSheet>
)

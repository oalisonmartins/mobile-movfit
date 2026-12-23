import { Folder, Pause, Pencil, SlidersHorizontal } from "lucide-react-native"
import { View } from "react-native"
import { DIET_COPY } from "@/presentation/copies/screens/diet"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { SettingsRow } from "@/shared/components/settings/settings-row"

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

export function DietMenuSheet({
  isVisible,
  title,
  description,
  onClose,
  onEdit,
  onOpenHistory,
  onOpenPreferences,
  onDeactivate,
  onDismiss,
}: DietMenuSheetProps) {
  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      onDismiss={onDismiss}
      title={title}
      description={description}
    >
      <View accessibilityLabel={DIET_COPY.menu.label}>
        <SettingsRow
          isFirst
          icon={Pencil}
          tone="success"
          label={DIET_COPY.menu.edit}
          onPress={onEdit}
        />

        <SettingsRow
          icon={Folder}
          tone="success"
          label={DIET_COPY.menu.history}
          onPress={onOpenHistory}
        />

        <SettingsRow
          icon={SlidersHorizontal}
          tone="success"
          label={DIET_COPY.menu.preferences}
          onPress={onOpenPreferences}
        />

        <SettingsRow
          icon={Pause}
          isDestructive
          label={DIET_COPY.menu.deactivate}
          onPress={onDeactivate}
        />
      </View>
    </BottomSheet>
  )
}

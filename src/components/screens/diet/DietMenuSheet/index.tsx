import { Folder, Pause, Pencil, SlidersHorizontal } from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Settings } from "@/components/common/Settings"
import { DIET_COPY } from "@/copies/screens/diet"

const { menu: COPY } = DIET_COPY

type Props = {
  visible: boolean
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
  visible,
  title,
  description,
  onClose,
  onEdit,
  onOpenHistory,
  onOpenPreferences,
  onDeactivate,
  onDismiss,
}: Props) => (
  <BottomSheet
    visible={visible}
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

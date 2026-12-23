import {
  ClipboardList,
  Folder,
  History,
  SlidersHorizontal,
} from "lucide-react-native"
import { View } from "react-native"
import { WORKOUT_COPY } from "@/presentation/copies/screens/workout"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { SettingsRow } from "@/shared/components/settings/settings-row"

interface WorkoutPlanMenuSheetProps {
  isVisible: boolean
  title: string
  description: string
  onClose: () => void
  onOpenPlan: () => void
  onOpenHistory: () => void
  onOpenPlans: () => void
  onOpenPreferences: () => void
}

export function WorkoutPlanMenuSheet({
  isVisible,
  title,
  description,
  onClose,
  onOpenPlan,
  onOpenHistory,
  onOpenPlans,
  onOpenPreferences,
}: WorkoutPlanMenuSheetProps) {
  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={title}
      description={description}
    >
      <View accessibilityLabel={WORKOUT_COPY.menu.label}>
        <SettingsRow
          isFirst
          icon={ClipboardList}
          tone="brand"
          label={WORKOUT_COPY.menu.plan}
          onPress={onOpenPlan}
        />

        <SettingsRow
          icon={History}
          tone="brand"
          label={WORKOUT_COPY.menu.history}
          onPress={onOpenHistory}
        />

        <SettingsRow
          icon={Folder}
          tone="brand"
          label={WORKOUT_COPY.menu.plans}
          onPress={onOpenPlans}
        />

        <SettingsRow
          icon={SlidersHorizontal}
          tone="brand"
          label={WORKOUT_COPY.menu.preferences}
          onPress={onOpenPreferences}
        />
      </View>
    </BottomSheet>
  )
}

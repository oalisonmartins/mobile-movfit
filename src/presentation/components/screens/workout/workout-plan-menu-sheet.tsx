import {
  ClipboardList,
  Folder,
  History,
  SlidersHorizontal,
} from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Settings } from "@/presentation/components/shared/settings"
import { WORKOUT_COPY } from "@/presentation/copies/screens/workout"

const { menu: COPY } = WORKOUT_COPY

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

export const WorkoutPlanMenuSheet = ({
  isVisible,
  title,
  description,
  onClose,
  onOpenPlan,
  onOpenHistory,
  onOpenPlans,
  onOpenPreferences,
}: WorkoutPlanMenuSheetProps) => (
  <BottomSheet
    isVisible={isVisible}
    onClose={onClose}
    title={title}
    description={description}
  >
    <View accessibilityLabel={COPY.label}>
      <Settings.Row
        isFirst
        icon={ClipboardList}
        tone="brand"
        label={COPY.plan}
        onPress={onOpenPlan}
      />

      <Settings.Row
        icon={History}
        tone="brand"
        label={COPY.history}
        onPress={onOpenHistory}
      />

      <Settings.Row
        icon={Folder}
        tone="brand"
        label={COPY.plans}
        onPress={onOpenPlans}
      />

      <Settings.Row
        icon={SlidersHorizontal}
        tone="brand"
        label={COPY.preferences}
        onPress={onOpenPreferences}
      />
    </View>
  </BottomSheet>
)

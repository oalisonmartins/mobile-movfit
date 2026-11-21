import {
  ClipboardList,
  Folder,
  History,
  SlidersHorizontal,
  Sparkle,
} from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Settings } from "@/components/common/Settings"
import { WORKOUT_COPY } from "@/copies/screens/workout"

const { menu: COPY } = WORKOUT_COPY

type Props = {
  visible: boolean
  title: string
  description: string
  onClose: () => void
  onOpenPlan: () => void
  onOpenHistory: () => void
  onOpenPlans: () => void
  onGenerate: () => void
  onOpenPreferences: () => void
}

export const WorkoutPlanMenuSheet = ({
  visible,
  title,
  description,
  onClose,
  onOpenPlan,
  onOpenHistory,
  onOpenPlans,
  onGenerate,
  onOpenPreferences,
}: Props) => (
  <BottomSheet
    visible={visible}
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
        icon={Sparkle}
        tone="brand"
        label={COPY.generate}
        onPress={onGenerate}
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

import { Clock, Plus } from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Settings } from "@/presentation/components/shared/settings"
import { Text } from "@/presentation/components/shared/text"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"

const { addMealSheet: COPY } = DIET_EDITOR_COPY

type Option = {
  id: string
  name: string
  time: string
}

interface AddMealSheetProps {
  isVisible: boolean
  options: Option[]
  onSelect: (optionId: string) => void
  onCreate: () => void
  onClose: () => void
  onDismiss?: () => void
}

export const AddMealSheet = ({
  isVisible,
  options,
  onSelect,
  onCreate,
  onClose,
  onDismiss,
}: AddMealSheetProps) => (
  <BottomSheet
    isVisible={isVisible}
    onClose={onClose}
    onDismiss={onDismiss}
    title={COPY.title}
    description={COPY.description}
  >
    {options.length === 0 && (
      <Text variant="body" tone="muted">
        {COPY.allUsed}
      </Text>
    )}

    <View>
      {options.map((option, optionIndex) => (
        <Settings.Row
          key={option.id}
          isFirst={optionIndex === 0}
          icon={Clock}
          tone="success"
          label={option.name}
          description={option.time}
          onPress={() => onSelect(option.id)}
        />
      ))}

      <Settings.Row
        isFirst={options.length === 0}
        icon={Plus}
        tone="brand"
        label={COPY.createMeal}
        onPress={onCreate}
      />
    </View>
  </BottomSheet>
)

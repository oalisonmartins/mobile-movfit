import { Clock, Plus } from "lucide-react-native"
import { View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"

const { addMealSheet: COPY } = DIET_EDITOR_COPY

type Option = {
  id: string
  name: string
  time: string
}

type Props = {
  visible: boolean
  options: Option[]
  onSelect: (optionId: string) => void
  onCreate: () => void
  onClose: () => void
  onDismiss?: () => void
}

export const AddMealSheet = ({
  visible,
  options,
  onSelect,
  onCreate,
  onClose,
  onDismiss,
}: Props) => (
  <BottomSheet
    visible={visible}
    onClose={onClose}
    onDismiss={onDismiss}
    title={COPY.title}
    description={COPY.description}
  >
    {options.length === 0 ? (
      <Text variant="body" tone="muted">
        {COPY.allUsed}
      </Text>
    ) : null}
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

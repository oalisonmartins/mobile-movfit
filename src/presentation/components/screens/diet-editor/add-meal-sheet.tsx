import { Clock, Plus } from "lucide-react-native"
import { View } from "react-native"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { SettingsRow } from "@/shared/components/settings/settings-row"
import { Text } from "@/shared/components/text"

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

export function AddMealSheet({
  isVisible,
  options,
  onSelect,
  onCreate,
  onClose,
  onDismiss,
}: AddMealSheetProps) {
  return (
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
        {options.map((option, index) => {
          return (
            <SettingsRow
              key={option.id}
              isFirst={index === 0}
              icon={Clock}
              tone="success"
              label={option.name}
              description={option.time}
              onPress={() => {
                onSelect(option.id)
              }}
            />
          )
        })}

        <SettingsRow
          isFirst={options.length === 0}
          icon={Plus}
          tone="brand"
          label={COPY.createMeal}
          onPress={onCreate}
        />
      </View>
    </BottomSheet>
  )
}

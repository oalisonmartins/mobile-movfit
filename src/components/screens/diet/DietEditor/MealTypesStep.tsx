import { ScrollView, View } from "react-native"
import { AddButton } from "@/components/common/AddButton"
import { Text } from "@/components/common/Text"
import { MealTypePicker } from "@/components/screens/diet/MealTypePicker"
import type { MealTypeOption } from "@/types/meal-type"
import { useDietEditorStyles } from "./styles"

type Props = {
  mealsPerDay: number
  options: MealTypeOption[]
  selectedTypeIds: string[]
  onToggle: (typeId: string) => void
  onRemove: (typeId: string) => void
  onCreate: () => void
}

export const MealTypesStep = ({
  mealsPerDay,
  options,
  selectedTypeIds,
  onToggle,
  onRemove,
  onCreate,
}: Props) => {
  const styles = useDietEditorStyles()

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.intro}>
        <Text variant="sectionTitle" accessibilityRole="header">
          Quais refeições você faz?
        </Text>
        <Text variant="sm" tone="muted">
          Sua preferência é de {mealsPerDay} refeições por dia. Você ajusta
          horários e alimentos no próximo passo.
        </Text>
      </View>

      <View style={styles.options}>
        {options.map(option => (
          <MealTypePicker.Option
            key={option.id}
            option={option}
            isSelected={selectedTypeIds.includes(option.id)}
            onToggle={() => onToggle(option.id)}
            onRemove={() => onRemove(option.id)}
          />
        ))}
      </View>

      <AddButton label="Criar outra refeição" onPress={onCreate} />
    </ScrollView>
  )
}

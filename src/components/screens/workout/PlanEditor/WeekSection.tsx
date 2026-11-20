import { View } from "react-native"
import { Text } from "@/components/common/Text"
import { PlanBuilder } from "@/components/screens/workout/PlanBuilder"
import type { DayDraft } from "@/types/workout-draft"
import { usePlanEditorStyles } from "./styles"

type Props = {
  days: DayDraft[]
  maxDays: number
  maxMinutes: number
  selectedIndex: number
  invalidIndexes: number[]
  error?: string
  onSelect: (index: number) => void
}

export const WeekSection = ({
  days,
  maxDays,
  maxMinutes,
  selectedIndex,
  invalidIndexes,
  error,
  onSelect,
}: Props) => {
  const styles = usePlanEditorStyles()

  return (
    <View style={styles.week}>
      <View style={styles.weekIntro}>
        <Text variant="label" tone="secondary">
          Semana
        </Text>
        <Text variant="caption" tone="muted">
          Até {maxDays} dias de treino de até {maxMinutes} min, pela sua
          preferência. Toque em um dia para editar.
        </Text>
      </View>
      <PlanBuilder.WeekPicker
        days={days}
        selectedIndex={selectedIndex}
        invalidIndexes={invalidIndexes}
        onSelect={onSelect}
      />
      {error ? (
        <Text variant="caption" tone="danger">
          {error}
        </Text>
      ) : invalidIndexes.length > 0 ? (
        <Text variant="caption" tone="danger">
          Revise os dias marcados em vermelho
        </Text>
      ) : null}
    </View>
  )
}

import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { ChoiceCard } from "./ChoiceCard"
import { Option } from "./types"

type Props<T extends string> = {
  options: Option<T>[]
  value?: T
  onChange: (value: T) => void
  columns?: 1 | 2
}

export const SingleChoice = <T extends string>({
  options,
  value,
  onChange,
  columns = 1,
}: Props<T>) => {
  const isGrid = columns === 2

  return (
    <View
      accessibilityRole="radiogroup"
      style={[styles.container, isGrid && styles.grid]}
    >
      {options.map(option => (
        <View key={option.value} style={isGrid ? styles.gridItem : undefined}>
          <ChoiceCard
            label={option.label}
            description={option.description}
            selected={option.value === value}
            onPress={() => onChange(option.value)}
          />
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  gridItem: {
    width: "48.5%",
  },
})

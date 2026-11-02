import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { ChipToggle } from "./ChipToggle"
import type { Option } from "./types"

interface ChipChoiceProps<T extends string> {
  options: Option<T>[]
  value?: T
  onChange: (value: T) => void
}

export const ChipChoice = <T extends string>({ options, value, onChange }: ChipChoiceProps<T>) => {
  return (
    <View accessibilityRole="radiogroup" style={styles.container}>
      {options.map(option => (
        <ChipToggle
          key={option.value}
          mode="radio"
          label={option.label}
          selected={option.value === value}
          onPress={() => onChange(option.value)}
        />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
  },
})

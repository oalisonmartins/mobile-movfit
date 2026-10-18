import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { ChipToggle } from "./ChipToggle"
import { Option } from "./types"

type MultiChoiceProps<T extends string> = {
  options: Option<T>[]
  value: T[]
  onChange: (value: T[]) => void
  max?: number
}

export const MultiChoice = <T extends string>({ options, value, onChange, max }: MultiChoiceProps<T>) => {
  // Ao atingir o limite, a escolha mais antiga dá lugar à nova.
  const toggle = (item: T) => {
    if (value.includes(item)) return onChange(value.filter(selected => selected !== item))
    if (!max || value.length < max) return onChange([...value, item])
    return onChange([...value.slice(1), item])
  }

  return (
    <View style={styles.container}>
      {options.map(option => (
        <ChipToggle
          key={option.value}
          label={option.label}
          selected={value.includes(option.value)}
          onPress={() => toggle(option.value)}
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

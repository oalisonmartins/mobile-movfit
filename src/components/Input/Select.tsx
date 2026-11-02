import { Check, ChevronDown, ChevronsUpDown, type LucideIcon, Search } from "lucide-react-native"
import { useState } from "react"
import { FlatList, Pressable, StyleSheet, View } from "react-native"
import { radii, sizes, spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { normalizeText } from "@/utils/normalize-text"
import { BottomSheet } from "../BottomSheet"
import { Text } from "../Text"
import { Field } from "./Field"
import { Input } from "./Input"
import { Option } from "./types"

export type SelectProps<T extends string> = {
  label?: string
  value?: T
  options: Option<T>[]
  onChange: (value: T) => void
  placeholder?: string
  searchable?: boolean
  icon?: LucideIcon
  sheetTitle?: string
  error?: string
}

type SelectOptionProps = {
  option: Option
  selected: boolean
  onPress: () => void
}

export const SelectOption = ({ option, selected, onPress }: SelectOptionProps) => {
  const { colors } = useTheme()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.option, { borderBottomColor: colors.surface.divider }]}
    >
      <View style={styles.optionText}>
        <Text variant="bodyStrong" tone={selected ? "brand" : "primary"}>
          {option.label}
        </Text>
        {option.description ? (
          <Text variant="caption" tone="muted">
            {option.description}
          </Text>
        ) : null}
      </View>
      {selected ? <Check size={sizes.icon.md} color={colors.text.brand} /> : null}
    </Pressable>
  )
}

export const Select = <T extends string>({
  label,
  value,
  options,
  onChange,
  placeholder = "Selecione",
  searchable,
  icon: Icon,
  sheetTitle,
  error,
}: SelectProps<T>) => {
  const {
    colors: { input },
  } = useTheme()

  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")

  const current = options.find(option => option.value === value)
  const filtered = query
    ? options.filter(option => normalizeText(option.label).includes(normalizeText(query)))
    : options
  const Trailing = searchable ? ChevronsUpDown : ChevronDown

  const close = () => {
    setIsOpen(false)
    setQuery("")
  }

  return (
    <Field label={label} error={error}>
      <Pressable
        onPress={() => setIsOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label ?? ""} ${current?.label ?? placeholder}`}
        style={[
          styles.trigger,
          { borderColor: error ? input.borderError : input.border, backgroundColor: input.background },
        ]}
      >
        {Icon ? <Icon size={sizes.icon.sm} color={input.icon} /> : null}
        <Text variant="bodyLg" color={current ? input.text : input.placeholder} style={styles.value} numberOfLines={1}>
          {current?.label ?? placeholder}
        </Text>
        <Trailing size={sizes.icon.md} color={input.icon} />
      </Pressable>

      <BottomSheet visible={isOpen} onClose={close} title={sheetTitle ?? label} scroll={false}>
        {searchable ? (
          <Input subtle icon={Search} placeholder="Buscar" value={query} onChangeText={setQuery} autoCorrect={false} />
        ) : null}
        <FlatList
          data={filtered}
          keyExtractor={option => option.value}
          style={styles.list}
          keyboardShouldPersistTaps="handled"
          initialNumToRender={20}
          renderItem={({ item }) => (
            <SelectOption
              option={item}
              selected={item.value === value}
              onPress={() => {
                onChange(item.value)
                close()
              }}
            />
          )}
        />
      </BottomSheet>
    </Field>
  )
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    height: sizes.input.height,
    paddingHorizontal: sizes.input.paddingX,
    borderRadius: radii.field,
    borderWidth: 1,
  },
  value: {
    flex: 1,
  },
  list: {
    maxHeight: 380,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    minHeight: 52,
    borderBottomWidth: 1,
  },
  optionText: {
    flex: 1,
  },
})

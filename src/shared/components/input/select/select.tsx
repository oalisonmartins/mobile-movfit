import {
  ChevronDown,
  ChevronsUpDown,
  type LucideIcon,
  Search,
} from "lucide-react-native"
import { useState } from "react"
import { FlatList, Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Field } from "@/shared/components/input/field"
import { Input } from "@/shared/components/input/input"
import { Text } from "@/shared/components/text"
import { normalizeText } from "@/shared/helpers/normalize-text"
import { sizes } from "@/shared/theme"
import { Option } from "@/shared/types/option"
import { SelectOption } from "./select-option"
import { styles } from "./styles"

export interface SelectProps<T extends string> {
  label?: string
  value?: T
  options: Option<T>[]
  placeholder?: string
  isSearchable?: boolean
  icon?: LucideIcon
  sheetTitle?: string
  error?: string
  onChange: (value: T) => void
}

export function Select<T extends string>({
  label,
  value,
  options,
  placeholder = "Selecione",
  isSearchable,
  icon: Icon,
  sheetTitle,
  error,
  onChange,
}: SelectProps<T>) {
  const {
    theme: {
      colors: { input },
    },
  } = useUnistyles()

  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")

  const current = options.find(option => {
    return option.value === value
  })
  const filtered = query
    ? options.filter(option => {
        return normalizeText(option.label).includes(normalizeText(query))
      })
    : options
  const Trailing = isSearchable ? ChevronsUpDown : ChevronDown

  function close() {
    setIsOpen(false)
    setQuery("")
  }

  return (
    <Field label={label} error={error}>
      <Pressable
        onPress={() => {
          setIsOpen(true)
        }}
        accessibilityRole="button"
        accessibilityLabel={`${label ?? ""} ${current?.label ?? placeholder}`}
        style={[
          styles.trigger,
          {
            borderColor: error ? input.borderError : input.border,
            backgroundColor: input.background,
          },
        ]}
      >
        {!!Icon && <Icon size={sizes.icon.sm} color={input.icon} />}

        <Text
          variant="bodyLg"
          color={current ? input.text : input.placeholder}
          style={styles.value}
          numberOfLines={1}
        >
          {current?.label ?? placeholder}
        </Text>

        <Trailing size={sizes.icon.md} color={input.icon} />
      </Pressable>

      <BottomSheet
        isVisible={isOpen}
        onClose={close}
        title={sheetTitle ?? label}
        isScrollable={false}
      >
        {!!isSearchable && (
          <Input
            isSubtle
            icon={Search}
            placeholder="Buscar"
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
          />
        )}

        <FlatList
          data={filtered}
          keyExtractor={option => {
            return option.value
          }}
          style={styles.list}
          keyboardShouldPersistTaps="handled"
          initialNumToRender={20}
          renderItem={({ item }) => {
            return (
              <SelectOption
                option={item}
                isSelected={item.value === value}
                onPress={() => {
                  onChange(item.value)
                  close()
                }}
              />
            )
          }}
        />
      </BottomSheet>
    </Field>
  )
}

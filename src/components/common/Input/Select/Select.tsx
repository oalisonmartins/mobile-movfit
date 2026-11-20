import {
  ChevronDown,
  ChevronsUpDown,
  type LucideIcon,
  Search,
} from "lucide-react-native"
import { useState } from "react"
import { FlatList, Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Text } from "@/components/common/Text"
import { sizes } from "@/constants/theme"
import { normalizeText } from "@/utils/normalize-text"
import { Field } from "../Field"
import { Input } from "../Input"
import { Option } from "../types"
import { SelectOption } from "./SelectOption"
import { styles } from "./styles"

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
    theme: {
      colors: { input },
    },
  } = useUnistyles()

  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")

  const current = options.find(option => option.value === value)
  const filtered = query
    ? options.filter(option =>
        normalizeText(option.label).includes(normalizeText(query)),
      )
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
          {
            borderColor: error ? input.borderError : input.border,
            backgroundColor: input.background,
          },
        ]}
      >
        {Icon ? <Icon size={sizes.icon.sm} color={input.icon} /> : null}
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
        visible={isOpen}
        onClose={close}
        title={sheetTitle ?? label}
        scroll={false}
      >
        {searchable ? (
          <Input
            subtle
            icon={Search}
            placeholder="Buscar"
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
          />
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

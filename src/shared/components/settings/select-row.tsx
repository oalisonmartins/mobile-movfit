import type { LucideIcon } from "lucide-react-native"
import { Search } from "lucide-react-native"
import { useState } from "react"
import { FlatList } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Input, SelectOption } from "@/shared/components/input"
import { normalizeText } from "@/shared/helpers/normalize-text"
import type { ToneName } from "@/shared/theme"
import type { Option } from "@/shared/types/option"
import { SettingsRow } from "./settings-row"

interface SelectRowProps<T extends string> {
  icon?: LucideIcon
  tone?: ToneName
  label: string
  value: T
  options: Option<T>[]
  sheetTitle?: string
  isSearchable?: boolean
  isFirst?: boolean
  onChange: (value: T) => void
}

export function SelectRow<T extends string>({
  icon,
  tone,
  label,
  value,
  options,
  sheetTitle,
  isSearchable = false,
  isFirst,
  onChange,
}: SelectRowProps<T>) {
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

  function close() {
    setIsOpen(false)
    setQuery("")
  }

  return (
    <>
      <SettingsRow
        icon={icon}
        tone={tone}
        label={label}
        value={current?.label}
        isFirst={isFirst}
        onPress={() => {
          setIsOpen(true)
        }}
      />

      <BottomSheet
        isVisible={isOpen}
        onClose={close}
        title={sheetTitle ?? label}
        isScrollable={false}
      >
        {isSearchable && (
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
          style={isSearchable ? styles.searchableList : styles.list}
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
    </>
  )
}

const styles = StyleSheet.create({
  list: {
    maxHeight: 380,
  },
  searchableList: {
    height: 380,
    flexShrink: 1,
  },
})

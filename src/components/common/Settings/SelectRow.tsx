import type { LucideIcon } from "lucide-react-native"
import { Search } from "lucide-react-native"
import { useState } from "react"
import { FlatList, StyleSheet } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Input, type Option, SelectOption } from "@/components/common/Input"
import type { ToneName } from "@/constants/theme"
import { normalizeText } from "@/utils/normalize-text"
import { Row } from "./Row"

type Props<T extends string> = {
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

export const SelectRow = <T extends string>({
  icon,
  tone,
  label,
  value,
  options,
  sheetTitle,
  isSearchable = false,
  isFirst,
  onChange,
}: Props<T>) => {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")

  const current = options.find(option => option.value === value)
  const filtered = query
    ? options.filter(option =>
        normalizeText(option.label).includes(normalizeText(query)),
      )
    : options

  const close = () => {
    setIsOpen(false)
    setQuery("")
  }

  return (
    <>
      <Row
        icon={icon}
        tone={tone}
        label={label}
        value={current?.label}
        isFirst={isFirst}
        onPress={() => setIsOpen(true)}
      />
      <BottomSheet
        visible={isOpen}
        onClose={close}
        title={sheetTitle ?? label}
        scroll={false}
      >
        {isSearchable ? (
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
          style={isSearchable ? styles.searchableList : styles.list}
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

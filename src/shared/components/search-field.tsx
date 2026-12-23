import { Search, X } from "lucide-react-native"
import { type ReactNode, useState } from "react"
import { Pressable, TextInput, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fontSize, fonts, radii } from "@/shared/theme"

interface SearchFieldProps {
  value: string
  placeholder: string
  accessibilityLabel: string
  trailing?: ReactNode
  onChangeText: (value: string) => void
}

export function SearchField({
  value,
  placeholder,
  accessibilityLabel,
  trailing,
  onChangeText,
}: SearchFieldProps) {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const input = colors.input
  const [isFocused, setIsFocused] = useState(false)

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[2.5],
          height: sizes.input.height + spacing[1],
          paddingLeft: sizes.input.paddingX + spacing[0.5],
          paddingRight: spacing[1.5],
          borderWidth: isFocused ? 1.5 : 1,
          borderColor: isFocused ? input.borderFocus : input.border,
        },
      ]}
    >
      <Search
        size={sizes.icon.md}
        color={isFocused ? colors.text.brand : input.icon}
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={input.placeholder}
        selectionColor={input.selection}
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel={accessibilityLabel}
        maxFontSizeMultiplier={1.3}
        onFocus={() => {
          setIsFocused(true)
        }}
        onBlur={() => {
          setIsFocused(false)
        }}
        style={styles.input}
      />

      {!!value && (
        <Pressable
          onPress={() => {
            onChangeText("")
          }}
          accessibilityRole="button"
          accessibilityLabel="Limpar busca"
          hitSlop={spacing[2]}
          style={({ pressed }) => {
            return [
              styles.clear,
              {
                backgroundColor: pressed
                  ? colors.panel.link.pressed
                  : colors.progress.track,
              },
            ]
          }}
        >
          <X size={sizes.icon.xs} color={input.icon} strokeWidth={2.6} />
        </Pressable>
      )}

      {trailing}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.input.backgroundSubtle,
      borderRadius: radii.full,
    },
    input: {
      flex: 1,
      height: "100%",
      fontFamily: fonts.medium,
      fontSize: fontSize.md,
      color: theme.colors.input.text,
    },
    clear: {
      width: 28,
      height: 28,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radii.full,
    },
  }
})

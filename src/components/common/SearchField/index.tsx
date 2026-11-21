import { Search, X } from "lucide-react-native"
import { type ReactNode, useState } from "react"
import { Pressable, StyleSheet, TextInput, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { fontSize, fonts } from "@/constants/theme"

type Props = {
  value: string
  placeholder: string
  accessibilityLabel: string
  onChangeText: (value: string) => void
  trailing?: ReactNode
}

export const SearchField = ({
  value,
  placeholder,
  accessibilityLabel,
  onChangeText,
  trailing,
}: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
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
          borderRadius: radii.full,
          borderWidth: isFocused ? 1.5 : 1,
          borderColor: isFocused ? input.borderFocus : input.border,
          backgroundColor: input.backgroundSubtle,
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
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={[styles.input, { color: input.text }]}
      />
      {value ? (
        <Pressable
          onPress={() => onChangeText("")}
          accessibilityRole="button"
          accessibilityLabel="Limpar busca"
          hitSlop={spacing[2]}
          style={({ pressed }) => [
            styles.clear,
            {
              borderRadius: radii.full,
              backgroundColor: pressed
                ? colors.panel.link.pressed
                : colors.progress.track,
            },
          ]}
        >
          <X size={sizes.icon.xs} color={input.icon} strokeWidth={2.6} />
        </Pressable>
      ) : null}
      {trailing}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: "100%",
    fontFamily: fonts.medium,
    fontSize: fontSize.md,
  },
  clear: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
})

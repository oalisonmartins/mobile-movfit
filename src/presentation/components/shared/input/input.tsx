import { LucideIcon } from "lucide-react-native"
import { type ComponentProps, type ReactNode, useState } from "react"
import { TextInput, TextInputProps, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  DEFAULT_BORDER_WIDTH,
  ERROR_BORDER_WIDTH,
  FOCUS_BORDER_WIDTH,
} from "@/constants/input"
import { fontSize, fonts, radii, sizes, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { Field } from "./field"

export interface InputProps extends TextInputProps {
  ref?: ComponentProps<typeof TextInput>["ref"]
  label?: string
  aside?: string
  hint?: string
  error?: string
  icon?: LucideIcon
  unit?: string
  isSubtle?: boolean
  trailing?: ReactNode
}

export const Input = ({
  ref,
  label,
  aside,
  hint,
  error,
  icon: Icon,
  unit,
  isSubtle,
  trailing,
  multiline,
  style,
  onFocus,
  onBlur,
  ...props
}: InputProps) => {
  const {
    theme: {
      colors: { input },
    },
  } = useUnistyles()

  const [isFocused, setIsFocused] = useState(false)

  const getBorderWidth = () => {
    if (error) {
      return ERROR_BORDER_WIDTH
    }
    if (isFocused) {
      return FOCUS_BORDER_WIDTH
    }

    return DEFAULT_BORDER_WIDTH
  }

  return (
    <Field label={label} aside={aside} hint={hint} error={error}>
      <View
        style={[
          styles.container,
          multiline && styles.containerMultiline,
          {
            borderWidth: getBorderWidth(),
            borderColor: error
              ? input.borderError
              : isFocused
                ? input.borderFocus
                : input.border,
            backgroundColor: isSubtle
              ? input.backgroundSubtle
              : input.background,
          },
        ]}
      >
        {Icon && <Icon size={sizes.icon.sm} color={input.icon} />}

        <TextInput
          {...props}
          ref={ref}
          placeholderTextColor={input.placeholder}
          selectionColor={input.selection}
          maxFontSizeMultiplier={1.3}
          textAlignVertical={multiline ? "top" : "center"}
          accessibilityLabel={label}
          accessibilityHint={error ?? hint}
          multiline={multiline}
          onFocus={event => {
            setIsFocused(true)
            onFocus?.(event)
          }}
          onBlur={event => {
            setIsFocused(false)
            onBlur?.(event)
          }}
          style={[
            styles.input,
            multiline && styles.inputMultiline,
            { color: input.text },
            style,
          ]}
        />

        {unit && (
          <Text
            variant="bodyLg"
            color={input.unit}
            numberOfLines={1}
            style={styles.unit}
          >
            {unit}
          </Text>
        )}

        {trailing}
      </View>
    </Field>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    minHeight: sizes.input.height,
    paddingHorizontal: sizes.input.paddingX,
    borderRadius: radii.field,
  },
  containerMultiline: {
    alignItems: "flex-start",
    minHeight: sizes.input.textAreaMinHeight,
    paddingVertical: spacing[3],
  },
  input: {
    flex: 1,
    minWidth: spacing[8],
    minHeight: sizes.input.height - 2,
    paddingVertical: 0,
    fontFamily: fonts.medium,
    fontSize: fontSize.lg,
  },
  inputMultiline: {
    minHeight: 72,
  },
  unit: {
    flexShrink: 1,
    fontFamily: fonts.semibold,
  },
})

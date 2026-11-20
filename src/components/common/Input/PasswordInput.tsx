import { Eye, EyeOff, Lock } from "lucide-react-native"
import { useState } from "react"
import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Input, type InputProps } from "./Input"

export type PasswordInputProps = Omit<
  InputProps,
  "secureTextEntry" | "trailing"
>

export const PasswordInput = (props: PasswordInputProps) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const [isVisible, setIsVisible] = useState(false)
  const VisibilityIcon = isVisible ? EyeOff : Eye

  return (
    <Input
      icon={Lock}
      autoCapitalize="none"
      autoCorrect={false}
      {...props}
      secureTextEntry={!isVisible}
      trailing={
        <Pressable
          onPress={() => setIsVisible(current => !current)}
          accessibilityRole="button"
          accessibilityLabel={isVisible ? "Ocultar senha" : "Mostrar senha"}
          hitSlop={spacing[3]}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
        >
          <VisibilityIcon size={sizes.icon.md} color={colors.input.icon} />
        </Pressable>
      }
    />
  )
}

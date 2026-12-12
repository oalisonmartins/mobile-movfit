import { useState } from "react"
import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { sizes } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { Input, type InputProps } from "./input"

export type PasswordInputProps = Omit<
  InputProps,
  "secureTextEntry" | "trailing"
>

export const PasswordInput = (props: PasswordInputProps) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const [isVisible, setIsVisible] = useState(false)

  return (
    <Input
      autoCapitalize="none"
      autoCorrect={false}
      {...props}
      secureTextEntry={!isVisible}
      trailing={
        <Pressable
          onPress={() => setIsVisible(current => !current)}
          accessibilityRole="button"
          accessibilityLabel={isVisible ? "Ocultar senha" : "Mostrar senha"}
          style={({ pressed }) => [
            styles.toggle,
            { opacity: pressed ? motion.pressedOpacity : 1 },
          ]}
        >
          <Icon
            name={isVisible ? "eyeOff" : "eye"}
            size={sizes.icon.md}
            color={colors.input.icon}
          />
        </Pressable>
      }
    />
  )
}

const styles = StyleSheet.create({
  toggle: {
    width: sizes.minTouch,
    height: sizes.minTouch,
    marginRight: -sizes.input.paddingX + 4,
    alignItems: "center",
    justifyContent: "center",
  },
})

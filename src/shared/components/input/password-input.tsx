import { useState } from "react"
import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import { sizes } from "@/shared/theme"
import { Input, type InputProps } from "./input"

export interface PasswordInputProps
  extends Omit<InputProps, "secureTextEntry" | "trailing"> {}

export function PasswordInput(props: PasswordInputProps) {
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
          onPress={() => {
            setIsVisible(current => {
              return !current
            })
          }}
          accessibilityRole="button"
          accessibilityLabel={isVisible ? "Ocultar senha" : "Mostrar senha"}
          style={({ pressed }) => {
            return [
              styles.toggle,
              { opacity: pressed ? motion.pressedOpacity : 1 },
            ]
          }}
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

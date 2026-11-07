import type { ReactNode } from "react"
import { Pressable, View } from "react-native"
import { StatCardContext } from "./context"
import { styles } from "./styles"

type Props = {
  children: ReactNode
  onPress?: () => void
}

export const Root = ({ children, onPress }: Props) => (
  <StatCardContext value={{ isPressable: Boolean(onPress) }}>
    {onPress ? (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      >
        {children}
      </Pressable>
    ) : (
      <View accessible style={styles.container}>
        {children}
      </View>
    )}
  </StatCardContext>
)

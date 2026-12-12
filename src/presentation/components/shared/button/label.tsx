import type { ReactNode } from "react"
import { Text } from "@/presentation/components/shared/text"
import { useButton } from "./context"
import { styles } from "./styles"

interface LabelProps {
  children: ReactNode
}

export const Label = ({ children }: LabelProps) => {
  const { variant, size, isBlocked } = useButton()

  styles.useVariants({
    color: variant,
    size: size === "default" ? undefined : size,
    isBlocked,
  })

  return (
    <Text
      variant={size === "sm" ? "label" : "bodyStrong"}
      style={styles.label}
      numberOfLines={1}
    >
      {children}
    </Text>
  )
}

import type { ReactNode } from "react"
import { Text } from "@/shared/components/text"
import { useButton } from "@/shared/hooks/components/use-button"
import { styles } from "./styles"

interface LabelProps {
  children: ReactNode
}

export function Label({ children }: LabelProps) {
  const { variant, size, isBlocked } = useButton()

  styles.useVariants({
    color: variant,
    size: size === "lg" ? size : undefined,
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

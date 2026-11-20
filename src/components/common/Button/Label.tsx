import type { ReactNode } from "react"
import { Text } from "@/components/common/Text"
import { useButton } from "./context"
import { styles } from "./styles"

type Props = {
  children: ReactNode
}

export const Label = ({ children }: Props) => {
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

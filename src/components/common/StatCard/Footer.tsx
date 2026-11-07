import type { ReactNode } from "react"
import { View } from "react-native"
import { styles } from "./styles"

type Props = {
  children: ReactNode
}

export const Footer = ({ children }: Props) => {
  return <View style={styles.footer}>{children}</View>
}

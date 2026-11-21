import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { SortableList } from "@/components/common/SortableList"
import { radii, spacing } from "@/constants/theme"

type Props = {
  onReorder: (from: number, to: number) => void
  children: ReactNode
}

export const Root = ({ onReorder, children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
      <SortableList.Root onReorder={onReorder}>{children}</SortableList.Root>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii["2xl"],
    paddingLeft: spacing[1.5],
    paddingRight: spacing[3],
  },
})

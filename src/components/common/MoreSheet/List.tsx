import { router } from "expo-router"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { useMoreSheet } from "./context"
import { Item } from "./Item"
import type { MoreItem } from "./items"

type Props = {
  items: MoreItem[]
  activeRouteName?: string
}

export const List = ({ items, activeRouteName }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { onClose } = useMoreSheet()

  const pressItem = (item: MoreItem) => {
    onClose()
    router.navigate(item.href)
  }

  return (
    <View accessibilityRole="menu" style={{ gap: spacing[1] }}>
      {items.map((item, index) => (
        <Item
          key={item.key}
          item={item}
          index={index}
          count={items.length}
          isActive={item.routeName === activeRouteName}
          onPress={() => pressItem(item)}
        />
      ))}
    </View>
  )
}

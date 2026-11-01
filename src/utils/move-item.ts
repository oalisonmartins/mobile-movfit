interface MoveItemInput<Item> {
  items: Item[]
  from: number
  to: number
}

export const moveItem = <Item>({ items, from, to }: MoveItemInput<Item>) => {
  const nextItems = [...items]
  const [movedItem] = nextItems.splice(from, 1)

  if (movedItem === undefined) {
    return items
  }

  nextItems.splice(to, 0, movedItem)

  return nextItems
}

type MoveItemInput<T> = {
  items: T[]
  from: number
  to: number
}

export const moveItem = <T>({ items, from, to }: MoveItemInput<T>) => {
  const nextItems = [...items]
  const [movedItem] = nextItems.splice(from, 1)

  if (movedItem === undefined) {
    return items
  }

  nextItems.splice(to, 0, movedItem)

  return nextItems
}

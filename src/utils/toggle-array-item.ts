export const toggleArrayItem = <Item>(items: Item[], item: Item) =>
  items.includes(item)
    ? items.filter(current => current !== item)
    : [...items, item]

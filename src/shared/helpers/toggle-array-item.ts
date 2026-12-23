export function toggleArrayItem<T>(items: T[], item: T) {
  if (items.includes(item)) {
    return items.filter(current => {
      return current !== item
    })
  }
  return [...items, item]
}

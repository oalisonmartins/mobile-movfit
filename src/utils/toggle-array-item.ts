export const toggleArrayItem = <T>(items: T[], item: T) => {
  if (items.includes(item)) {
    return items.filter(current => current !== item)
  }
  return [...items, item]
}

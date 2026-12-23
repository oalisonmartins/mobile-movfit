export function getKeys(prefix: string, count: number) {
  return Array.from({ length: count }, (_, position) => {
    return `${prefix}-${position}`
  })
}

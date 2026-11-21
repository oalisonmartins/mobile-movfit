export const getKeys = (prefix: string, count: number) =>
  Array.from({ length: count }, (_, position) => `${prefix}-${position}`)

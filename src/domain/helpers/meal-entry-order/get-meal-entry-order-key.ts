export function getEntryOrderKey(date: string, mealId: string) {
  return `${date}:${mealId}`
}

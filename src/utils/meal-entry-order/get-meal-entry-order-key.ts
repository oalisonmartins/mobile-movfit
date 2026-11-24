export const getEntryOrderKey = (date: string, mealId: string) => {
  return `${date}:${mealId}`
}

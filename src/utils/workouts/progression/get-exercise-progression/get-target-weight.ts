export const getTargetWeight = (weightInKg: number) => {
  if (weightInKg > 0) {
    return weightInKg
  }

  return null
}

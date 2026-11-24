export const divideByAmount = (value: number, amount: number) => {
  if (amount > 0) {
    return value / amount
  }

  return 0
}

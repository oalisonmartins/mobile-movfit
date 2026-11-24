export const joinWithAnd = (values: string[]) => {
  if (values.length <= 1) {
    return values.join("")
  }

  return `${values.slice(0, -1).join(", ")} e ${values[values.length - 1]}`
}

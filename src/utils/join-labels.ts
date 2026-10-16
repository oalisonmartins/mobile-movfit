export const joinLabels = (values: string[], empty = "Nenhuma") => {
  return values.length ? values.join(", ") : empty
}

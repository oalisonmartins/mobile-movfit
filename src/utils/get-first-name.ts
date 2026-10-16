export const getFirstName = (name: string) => {
  const [firstName = ""] = name.trim().split(/\s+/)

  return firstName
}

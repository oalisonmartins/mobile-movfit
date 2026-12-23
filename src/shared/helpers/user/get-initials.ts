export function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => {
      return part.charAt(0).toUpperCase()
    })
    .join("")
}

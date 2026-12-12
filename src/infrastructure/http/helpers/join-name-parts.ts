export function joinNameParts(parts: (string | null | undefined)[]) {
  const name = parts.filter(Boolean).join(" ").trim()
  return name.length > 0 ? name : undefined
}

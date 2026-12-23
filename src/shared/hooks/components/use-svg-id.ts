import { useId } from "react"

export function useSvgId() {
  return `svg-${useId().replace(/[^a-zA-Z0-9]/g, "")}`
}

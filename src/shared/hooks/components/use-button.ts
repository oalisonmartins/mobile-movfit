import { use } from "react"
import { ButtonContext } from "@/shared/components/button/context"

export function useButton() {
  const context = use(ButtonContext)

  if (!context) {
    throw new Error(
      "Os componentes do Button devem ser usados dentro de <Button.Root>.",
    )
  }

  return context
}

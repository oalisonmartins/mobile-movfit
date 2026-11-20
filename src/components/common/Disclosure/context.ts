import { createContext, use } from "react"

interface DisclosureContextData {
  isOpen: boolean
  toggle: () => void
}

export const DisclosureContext = createContext<DisclosureContextData | null>(
  null,
)

export const useDisclosure = () => {
  const context = use(DisclosureContext)

  if (!context) {
    throw new Error(
      "Os componentes do Disclosure devem ser usados dentro de <Disclosure.Root>.",
    )
  }

  return context
}

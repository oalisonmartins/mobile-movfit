import { type ReactNode, useState } from "react"
import { DisclosureContext } from "./context"

interface RootProps {
  children: ReactNode
  defaultOpen?: boolean
}

export const Root = ({ children, defaultOpen = false }: RootProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const toggle = () => setIsOpen(current => !current)

  return <DisclosureContext value={{ isOpen, toggle }}>{children}</DisclosureContext>
}

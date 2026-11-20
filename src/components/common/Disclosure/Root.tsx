import { type ReactNode, useState } from "react"
import { DisclosureContext } from "./context"

type Props = {
  children: ReactNode
  defaultOpen?: boolean
}

export const Root = ({ children, defaultOpen = false }: Props) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const toggle = () => setIsOpen(current => !current)

  return (
    <DisclosureContext value={{ isOpen, toggle }}>{children}</DisclosureContext>
  )
}

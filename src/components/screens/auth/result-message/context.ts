import { createContext, useContext } from "react"

export type ResultMessageTone = "brand" | "warning"

interface ResultMessageContextValue {
  tone: ResultMessageTone
}

export const ResultMessageContext =
  createContext<ResultMessageContextValue | null>(null)

export const useResultMessage = () => {
  const context = useContext(ResultMessageContext)

  if (!context) {
    throw new Error(
      "ResultMessage parts must be rendered inside ResultMessage.Root",
    )
  }

  return context
}

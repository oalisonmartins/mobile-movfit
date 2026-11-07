import { type ErrorBoundaryProps } from "expo-router"
import { ErrorFallback } from "./ErrorFallback"

export const ErrorBoundary = (props: ErrorBoundaryProps) => {
  return <ErrorFallback {...props} />
}

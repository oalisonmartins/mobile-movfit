import { type ErrorBoundaryProps } from "expo-router"
import { ErrorFallback } from "./error-fallback"

export const ErrorBoundary = (props: ErrorBoundaryProps) => {
  return <ErrorFallback {...props} />
}

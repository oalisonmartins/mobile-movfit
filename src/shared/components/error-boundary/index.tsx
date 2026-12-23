import { type ErrorBoundaryProps } from "expo-router"
import { ErrorFallback } from "./error-fallback"

export function ErrorBoundary(props: ErrorBoundaryProps) {
  return <ErrorFallback {...props} />
}

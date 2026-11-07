import { type ErrorBoundaryProps } from "expo-router"
import { ThemeProvider } from "@/contexts/theme"
import { ErrorFallback } from "./ErrorFallback"

export const ErrorBoundary = (props: ErrorBoundaryProps) => {
  return (
    <ThemeProvider>
      <ErrorFallback {...props} />
    </ThemeProvider>
  )
}

import { QueryClientProvider } from "@tanstack/react-query"
import { type ReactNode } from "react"
import { useThemeSync } from "@/hooks/use-theme-sync"
import { queryClient } from "@/lib/query/client"
import { ThemedToaster } from "./ThemedToaster"

interface AppProvidersProps {
  children: ReactNode
}

export const AppProviders = ({ children }: AppProvidersProps) => {
  useThemeSync()

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ThemedToaster />
    </QueryClientProvider>
  )
}

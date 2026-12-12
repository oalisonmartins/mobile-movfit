import { QueryClientProvider } from "@tanstack/react-query"
import { type ReactNode } from "react"
import { queryClient } from "@/infrastructure/lib/query/client"
import { useThemeSync } from "@/presentation/hooks/use-theme-sync"
import { ThemedToaster } from "./themed-toaster"

interface AppProviderProps {
  children: ReactNode
}

export const AppProvider = ({ children }: AppProviderProps) => {
  useThemeSync()

  return (
    <QueryClientProvider client={queryClient}>
      {children}

      <ThemedToaster />
    </QueryClientProvider>
  )
}

import { QueryClientProvider } from "@tanstack/react-query"
import { type ReactNode } from "react"
import { useThemeSync } from "@/hooks/use-theme-sync"
import { queryClient } from "@/lib/query/client"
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

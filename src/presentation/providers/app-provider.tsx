import { QueryClientProvider } from "@tanstack/react-query"
import { type ReactNode } from "react"
import { queryClient } from "@/application/lib/query/client"
import { useThemeSync } from "@/presentation/hooks/use-theme-sync"
import { ThemedToaster } from "@/shared/components/themed-toaster"

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  useThemeSync()

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ThemedToaster />
    </QueryClientProvider>
  )
}

import { QueryClientProvider } from "@tanstack/react-query"
import { type ReactNode } from "react"
import { AuthProvider } from "@/contexts/auth"
import { useThemeSync } from "@/hooks/use-theme-sync"
import { queryClient } from "@/lib/query/client"
import { ThemedToaster } from "./ThemedToaster"

type Props = {
  children: ReactNode
}

export const AppProviders = ({ children }: Props) => {
  useThemeSync()

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {children}
        <ThemedToaster />
      </AuthProvider>
    </QueryClientProvider>
  )
}

import { QueryClientProvider } from "@tanstack/react-query"
import { type ReactNode } from "react"
import { AuthProvider } from "@/contexts/auth"
import { ThemeProvider } from "@/contexts/theme"
import { queryClient } from "@/lib/query/client"
import { ThemedToaster } from "./ThemedToaster"

type Props = {
  children: ReactNode
}

export const AppProviders = ({ children }: Props) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          {children}
          <ThemedToaster />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

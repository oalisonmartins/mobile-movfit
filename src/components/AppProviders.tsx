import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { type ReactNode, useState } from "react"
import { Toaster } from "sonner-native"

import { ThemeProvider, useTheme } from "@/theme/ThemeProvider"

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 30_000, retry: 1 },
          mutations: { retry: 0 },
        },
      }),
  )

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        {children}
        <ThemedToaster />
      </ThemeProvider>
    </QueryClientProvider>
  )
}

function ThemedToaster() {
  const { colors, scheme, motion, radii, fonts, typography } = useTheme()
  const t = colors.toast
  return (
    <Toaster
      theme={scheme}
      position="top-center"
      duration={motion.toast}
      maxFontSizeMultiplier={1.4}
      toastOptions={{
        style: { backgroundColor: t.background, borderColor: t.border, borderWidth: 1, borderRadius: radii.xl },
        titleStyle: { ...typography.bodyStrong, color: t.text, fontFamily: fonts.bold },
        descriptionStyle: { ...typography.caption, color: colors.text.muted },
      }}
    />
  )
}

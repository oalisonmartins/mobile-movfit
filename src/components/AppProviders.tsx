import { QueryClientProvider } from "@tanstack/react-query"
import type { ReactNode } from "react"
import { Toaster } from "sonner-native"

import { AuthProvider } from "@/contexts/auth"
import { ThemeProvider, useTheme } from "@/contexts/theme"
import { queryClient } from "@/lib/query/client"

export function AppProviders({ children }: { children: ReactNode }) {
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
        style: { backgroundColor: t.background, borderColor: t.border, borderWidth: 1, borderRadius: radii.card },
        titleStyle: { ...typography.bodyStrong, color: t.text, fontFamily: fonts.bold },
        descriptionStyle: { ...typography.caption, color: colors.text.muted },
        actionButtonStyle: { backgroundColor: t.action.background, borderRadius: radii.full },
        actionButtonTextStyle: { ...typography.label, color: t.action.text },
      }}
    />
  )
}

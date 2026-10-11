// Query keys centralizadas
export const keys = {
  onboardingStatus: ["onboarding-status"] as const,
  me: ["me"] as const,
  dietPreference: ["diet-preference"] as const,
  workoutPreference: ["workout-preference"] as const,
  diets: {
    all: ["diets"] as const,
    active: ["diets", "active"] as const,
  },
  foods: (term: string) => ["foods", term] as const,
  nutrition: {
    all: ["nutrition"] as const,
    progress: (day: string) => ["nutrition", "progress", day] as const,
    entries: (from: string, to: string) => ["nutrition", "entries", from, to] as const,
  },
  hydration: {
    all: ["hydration"] as const,
    progress: (day: string) => ["hydration", "progress", day] as const,
    logs: (from: string, to: string) => ["hydration", "logs", from, to] as const,
  },
  weight: {
    all: ["weight"] as const,
    evolution: (from?: string, to?: string) => ["weight", "evolution", from ?? "", to ?? ""] as const,
  },
  measures: {
    all: ["measures"] as const,
    latest: ["measures", "latest"] as const,
    suggested: ["measures", "suggested"] as const,
    evolution: (muscles: string[], from?: string) => ["measures", "evolution", muscles.join(","), from ?? ""] as const,
  },
  workout: {
    all: ["workout"] as const,
    plan: ["workout", "plan"] as const,
    streak: ["workout", "streak"] as const,
    history: ["workout", "history"] as const,
  },
  subscription: ["subscription"] as const,
  settings: ["settings"] as const,
}

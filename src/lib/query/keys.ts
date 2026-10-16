export const keys = {
  users: {
    all: () => ["users"] as const,
    me: () => [...keys.users.all(), "me"] as const,
    profile: (userId: string) => [...keys.users.all(), userId, "profile"] as const,
  },
  hydrations: {
    all: () => ["hydrations"] as const,
    logs: (from: string, to: string) => [...keys.hydrations.all(), "logs", from, to] as const,
    progress: (date: string) => [...keys.hydrations.all(), "progress", date] as const,
  },
  nutritions: {
    all: () => ["nutritions"] as const,
    progress: (day: string) => [...keys.nutritions.all(), "progress", day] as const,
    entries: (from: string, to: string) => [...keys.nutritions.all(), "entries", from, to] as const,
  },
  workouts: {
    all: () => ["workouts"] as const,
    plan: () => [...keys.workouts.all(), "plan"] as const,
    streak: () => [...keys.workouts.all(), "streak"] as const,
    preference: () => [...keys.workouts.all(), "preference"] as const,
  },
  measures: {
    all: () => ["measures"] as const,
    latest: () => [...keys.measures.all(), "latest"] as const,
    suggested: () => [...keys.measures.all(), "suggested"] as const,
    evolution: (muscles: string[], from: string = "") =>
      [...keys.measures.all(), "evolution", ...muscles, from] as const,
  },
  weights: {
    all: () => ["weights"] as const,
    evolution: (from: string = "", to: string = "") => [...keys.weights.all(), "evolution", from, to] as const,
  },
  onboarding: {
    all: () => ["onboarding"] as const,
    status: () => [...keys.onboarding.all(), "status"] as const,
  },
  diets: {
    all: () => ["diets"] as const,
    active: () => [...keys.diets.all(), "active"] as const,
    preference: () => [...keys.diets.all(), "preference"] as const,
  },
  foods: {
    search: (term: string) => ["foods", term] as const,
  },
  subscriptions: {
    all: () => ["subscriptions"] as const,
  },
  settings: {
    all: () => ["settings"] as const,
  },
}

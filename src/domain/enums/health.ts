export const REPRODUCTIVE_STATUSES = ["NONE", "PREGNANT", "LACTATING"] as const

export const STEP_COUNT_SOURCES = ["APPLE_HEALTH", "HEALTH_CONNECT"] as const

export type ReproductiveStatus = (typeof REPRODUCTIVE_STATUSES)[number]
export type StepCountSource = (typeof STEP_COUNT_SOURCES)[number]

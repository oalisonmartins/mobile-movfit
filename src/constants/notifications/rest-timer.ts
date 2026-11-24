export const REST_TIMER_CHANNEL = {
  id: "rest-timer",
  name: "Fim do descanso",
} as const

export const REST_TIMER_PROGRESS_CHANNEL = {
  id: "rest-timer-progress",
  name: "Contagem do descanso",
} as const

export const REST_TIMER_CATEGORY_ID = "rest-timer"

export const REST_TIMER_DONE_ID = "rest-timer-done"

export const REST_TIMER_PROGRESS_ID = "rest-timer-progress"

export const REST_TIMER_ACTIONS = {
  nextSet: "rest-next-set",
  extend: "rest-extend",
  skip: "rest-skip",
} as const

export const REST_TIMER_EXTRA_SECONDS = 30

export const REST_TIMER_DATA = { kind: "rest-timer" } as const

export const PASSWORD_RULES = [
  {
    id: "length",
    label: "8 ou mais caracteres",
    test: (value: string) => {
      return value.length >= 8
    },
  },
  {
    id: "upper",
    label: "Uma letra maiúscula",
    test: (value: string) => {
      return /[A-Z]/.test(value)
    },
  },
  {
    id: "lower",
    label: "Uma letra minúscula",
    test: (value: string) => {
      return /[a-z]/.test(value)
    },
  },
  {
    id: "number",
    label: "Um número",
    test: (value: string) => {
      return /[0-9]/.test(value)
    },
  },
  {
    id: "symbol",
    label: "Um símbolo",
    test: (value: string) => {
      return /[^A-Za-z0-9]/.test(value)
    },
  },
] as const

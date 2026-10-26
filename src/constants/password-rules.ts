export const PASSWORD_RULES = [
  {
    id: "length",
    label: "Mínimo de 8 caracteres",
    test: (value: string) => value.length >= 8,
  },
  {
    id: "upper",
    label: "Uma letra maiúscula",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    id: "lower",
    label: "Uma letra minúscula",
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    id: "number",
    label: "Um número",
    test: (value: string) => /[0-9]/.test(value),
  },
  {
    id: "symbol",
    label: "Um símbolo",
    test: (value: string) => /[^A-Za-z0-9]/.test(value),
  },
] as const

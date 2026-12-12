import type { HouseholdUnit } from "@/domain/enums/meal-planner"

export const HOUSEHOLD_UNIT_LABELS: Record<
  HouseholdUnit,
  { singular: string; plural: string }
> = {
  UNIT: { singular: "unidade", plural: "unidades" },
  SLICE: { singular: "fatia", plural: "fatias" },
  FILLET: { singular: "filé", plural: "filés" },
  TABLESPOON: { singular: "colher de sopa", plural: "colheres de sopa" },
  TEASPOON: { singular: "colher de chá", plural: "colheres de chá" },
  SERVING_SPOON: { singular: "colher de servir", plural: "colheres de servir" },
  LADLE: { singular: "concha", plural: "conchas" },
  CUP: { singular: "xícara", plural: "xícaras" },
  GLASS: { singular: "copo", plural: "copos" },
  SERVING: { singular: "porção", plural: "porções" },
}

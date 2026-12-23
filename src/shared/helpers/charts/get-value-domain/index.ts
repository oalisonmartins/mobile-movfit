import { getFittedDomain } from "./get-fitted-domain"
import { getPaddedDomain } from "./get-padded-domain"
import { getZeroBasedDomain } from "./get-zero-based-domain"
import { ValueDomain, ValueDomainInput } from "./types"

export function getValueDomain(input: ValueDomainInput): ValueDomain {
  if (input.values.length === 0) {
    return {
      minimum: 0,
      maximum: 1,
      ticks: [0, 1],
    }
  }

  switch (input.scale) {
    case "zero": {
      return getZeroBasedDomain(input)
    }
    case "padded": {
      return getPaddedDomain(input)
    }
    case "fit": {
      return getFittedDomain(input)
    }
  }
}

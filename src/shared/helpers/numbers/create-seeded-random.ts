const FNV_OFFSET_BASIS = 2166136261
const FNV_PRIME = 16777619
const MULBERRY_INCREMENT = 0x6d2b79f5
const UINT32_RANGE = 4294967296

export function createSeededRandom(seed: string) {
  let state = FNV_OFFSET_BASIS

  for (const character of seed) {
    state = Math.imul(state ^ character.charCodeAt(0), FNV_PRIME)
  }

  return () => {
    state = (state + MULBERRY_INCREMENT) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed

    return ((mixed ^ (mixed >>> 14)) >>> 0) / UINT32_RANGE
  }
}

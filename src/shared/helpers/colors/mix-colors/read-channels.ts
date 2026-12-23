import { HEX_CHANNEL_STARTS } from "@/shared/constants/colors/channels"

export function readChannels(hexColor: string) {
  const hex = hexColor.replace("#", "")

  return HEX_CHANNEL_STARTS.map(start => {
    return Number.parseInt(hex.slice(start, start + 2), 16)
  })
}

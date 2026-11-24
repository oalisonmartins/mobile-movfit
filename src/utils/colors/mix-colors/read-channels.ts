import { HEX_CHANNEL_STARTS } from "@/constants/colors/channels"

export const readChannels = (hexColor: string) => {
  const hex = hexColor.replace("#", "")

  return HEX_CHANNEL_STARTS.map(start =>
    Number.parseInt(hex.slice(start, start + 2), 16),
  )
}

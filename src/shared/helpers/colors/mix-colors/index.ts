import { readChannels } from "./read-channels"
import { toHexChannel } from "./to-hex-channel"

export function mixColors(
  baseColor: string,
  overlayColor: string,
  overlayWeight: number,
) {
  const baseChannels = readChannels(baseColor)
  const overlayChannels = readChannels(overlayColor)
  const mixedChannels = baseChannels.map((channel, channelIndex) => {
    return (
      channel +
      ((overlayChannels[channelIndex] ?? channel) - channel) * overlayWeight
    )
  })

  return `#${mixedChannels.map(toHexChannel).join("")}`
}

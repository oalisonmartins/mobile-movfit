import { readChannels } from "./read-channels"
import { toHexChannel } from "./to-hex-channel"

export const mixColors = (
  baseColor: string,
  overlayColor: string,
  overlayWeight: number,
) => {
  const baseChannels = readChannels(baseColor)
  const overlayChannels = readChannels(overlayColor)
  const mixedChannels = baseChannels.map(
    (channel, channelIndex) =>
      channel +
      ((overlayChannels[channelIndex] ?? channel) - channel) * overlayWeight,
  )

  return `#${mixedChannels.map(toHexChannel).join("")}`
}

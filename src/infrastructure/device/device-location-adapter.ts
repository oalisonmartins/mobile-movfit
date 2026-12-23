import * as Location from "expo-location"
import { Linking } from "react-native"
import type { ApproximateLocation } from "@/shared/contracts/location"

const LAST_KNOWN_MAX_AGE_IN_MS = 24 * 60 * 60 * 1000

export const deviceLocationAdapter = {
  hasPermission: async () => {
    const { status } = await Location.getForegroundPermissionsAsync()

    return status === Location.PermissionStatus.GRANTED
  },
  requestPermission: async () => {
    const { status } = await Location.requestForegroundPermissionsAsync()

    return status === Location.PermissionStatus.GRANTED
  },
  getApproximatePosition: async (): Promise<ApproximateLocation> => {
    const lastKnown = await Location.getLastKnownPositionAsync({
      maxAge: LAST_KNOWN_MAX_AGE_IN_MS,
    })
    const position =
      lastKnown ??
      (await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Lowest,
      }))

    return {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    }
  },
  openSettings: () => {
    return Linking.openSettings()
  },
}

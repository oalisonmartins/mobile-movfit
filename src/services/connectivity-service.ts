import NetInfo, { type NetInfoState } from "@react-native-community/netinfo"

const isConnected = (state: NetInfoState) =>
  state.isConnected !== false && state.isInternetReachable !== false

const subscribe = (listener: (isOnline: boolean) => void) =>
  NetInfo.addEventListener(state => listener(isConnected(state)))

export const connectivityService = { subscribe }

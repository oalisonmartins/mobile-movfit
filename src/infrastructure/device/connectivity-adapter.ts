import NetInfo, { type NetInfoState } from "@react-native-community/netinfo"

function isConnected(state: NetInfoState) {
  return state.isConnected !== false && state.isInternetReachable !== false
}

function subscribe(listener: (isOnline: boolean) => void) {
  return NetInfo.addEventListener(state => {
    listener(isConnected(state))
  })
}

export const connectivityAdapter = { subscribe }

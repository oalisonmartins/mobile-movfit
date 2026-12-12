import { createMMKV, type MMKV } from "react-native-mmkv"

export const deviceStorage: MMKV = createMMKV({ id: "movfit.device" })

export const userStorage: MMKV = createMMKV({ id: "movfit.user" })

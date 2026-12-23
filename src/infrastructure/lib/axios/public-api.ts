import axios from "axios"
import { API_TIMEOUT_IN_MS } from "@/infrastructure/constants/api/api-timeout-in-ms"

export const publicApi = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: API_TIMEOUT_IN_MS,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
})

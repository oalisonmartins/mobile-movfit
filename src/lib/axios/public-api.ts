import axios from "axios"

export const publicApi = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10_000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
})

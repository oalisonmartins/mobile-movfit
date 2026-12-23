import { connectivityAdapter } from "@/infrastructure/device/connectivity-adapter"

interface ConnectivityAdapter {
  subscribe(listener: (isOnline: boolean) => void): () => void
}

export class ConnectivityController {
  constructor(private readonly adapter: ConnectivityAdapter) {}

  subscribe(listener: (isOnline: boolean) => void) {
    return this.adapter.subscribe(listener)
  }
}

export const connectivityController = new ConnectivityController(
  connectivityAdapter,
)

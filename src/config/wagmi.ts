import { http, createConfig } from 'wagmi'
import { sepolia } from 'wagmi/chains'
import { getDefaultConfig } from '@rainbow-me/rainbowkit'

declare module 'wagmi' {
  interface Register {
    config: typeof config
  }
}

export const config = getDefaultConfig({
  appName: 'ForgeVault',
  projectId: '865ba95cacc558abcad4efb9c21ffb39', // Replace later
  chains: [sepolia],
  transports: {
    [sepolia.id]: http(),
  },
})

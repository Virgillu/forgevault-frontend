import { type Abi } from 'viem'

export const FORGE_VAULT_ABI = [
  {
    type: 'function',
    name: 'totalAssets',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint256', internalType: 'uint256' }],
  },
] as const satisfies Abi

export const FORGE_VAULT_ADDRESS = '0x610E80Db537f658da8157ACf3d1C7FD141E0Bf16' as const

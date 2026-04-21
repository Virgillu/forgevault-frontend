import { useReadContract, useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { FORGE_VAULT_ABI, FORGE_VAULT_ADDRESS } from './contracts/forgeVault'

function App() {
  const { isConnected, address } = useAccount()
  
  const { data: totalAssets, isPending, error } = useReadContract({
    address: FORGE_VAULT_ADDRESS,
    abi: FORGE_VAULT_ABI,
    functionName: 'totalAssets',
  })

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>🏦 ForgeVault Dashboard</h1>
        <ConnectButton />
      </div>
      <hr />
      <h2>Vault Information</h2>
      {!isConnected && <p>⚠️ Please connect your wallet to view vault data.</p>}
      {isConnected && (
        <>
          <p><strong>Connected Address:</strong> {address?.slice(0,6)}...{address?.slice(-4)}</p>
          <h3>Total Assets (Underlying Tokens):</h3>
          {isPending && <p>Loading...</p>}
          {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}
          {totalAssets !== undefined && (
            <p><strong>{totalAssets.toString()}</strong> wei</p>
          )}
        </>
      )}
    </div>
  )
}

export default App
git add vercel.json package.json package-lock.json
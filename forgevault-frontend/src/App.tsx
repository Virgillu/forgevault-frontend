import { useState, useEffect } from 'react';
import { MetaMaskSDK } from '@metamask/sdk';

// ===================== CONTRACT ADDRESSES (Sepolia) =====================
const FORGE_VAULT_ADDRESS = '0x610E80Db537f658da8157ACf3d1C7FD141E0Bf16';
const MY_TOKEN_ADDRESS   = '0xF16eD8b9E44Fa707901031ACcf4Dd2Dac38C9c10';

// ===================== FUNCTION SELECTORS =====================
const TOTAL_ASSETS_SELECTOR = '0x01e1d114';          // totalAssets()
const BALANCE_OF_SELECTOR   = '0x70a08231';          // balanceOf(address)
const APPROVE_SELECTOR      = '0x095ea7b3';          // approve(address,uint256)
const DEPOSIT_SELECTOR      = '0x6e553f65';          // deposit(uint256,address)
const WITHDRAW_SELECTOR     = '0x2e1a7d4d';          // withdraw(uint256,address,address)

// ===================== MAIN COMPONENT =====================
function App() {
  const [account, setAccount] = useState<string | null>(null);
  const [totalAssets, setTotalAssets] = useState<string | null>(null);
  const [fvTokenBalance, setFvTokenBalance] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sdk, setSdk] = useState<any>(null);

  // Transaction status states
  const [approveStatus, setApproveStatus] = useState<{ pending: boolean; hash?: string; error?: string }>({ pending: false });
  const [depositStatus, setDepositStatus] = useState<{ pending: boolean; hash?: string; error?: string }>({ pending: false });
  const [withdrawStatus, setWithdrawStatus] = useState<{ pending: boolean; hash?: string; error?: string }>({ pending: false });

  // Initialize MetaMask SDK once
  useEffect(() => {
    const MMSDK = new MetaMaskSDK();
    setSdk(MMSDK);
  }, []);

  // ---------- Helper: pad address to 32 bytes (remove 0x) ----------
  const padAddress = (addr: string) => addr.slice(2).padStart(64, '0');

  // ---------- Helper: pad amount (decimal string -> hex, 64 chars) ----------
  const padAmount = (amount: string) => BigInt(amount).toString(16).padStart(64, '0');

  // ---------- Refresh totalAssets from the vault (using public RPC) ----------
  const refreshTotalAssets = async () => {
    const rpcUrl = 'https://ethereum-sepolia.publicnode.com';
    const payload = {
      jsonrpc: '2.0',
      method: 'eth_call',
      params: [{ to: FORGE_VAULT_ADDRESS, data: TOTAL_ASSETS_SELECTOR }, 'latest'],
      id: 1,
    };
    try {
      const res = await fetch(rpcUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.result) {
        const value = parseInt(result.result, 16);
        setTotalAssets(value.toString());
      } else {
        setTotalAssets('0');
      }
    } catch (err) {
      console.error('Failed to fetch totalAssets:', err);
      setTotalAssets('Error');
    }
  };

  // ---------- Refresh user's fvToken (shares) balance ----------
  const refreshFvTokenBalance = async (userAddress: string) => {
    const rpcUrl = 'https://ethereum-sepolia.publicnode.com';
    const data = BALANCE_OF_SELECTOR + padAddress(userAddress);
    const payload = {
      jsonrpc: '2.0',
      method: 'eth_call',
      params: [{ to: FORGE_VAULT_ADDRESS, data: data }, 'latest'],
      id: 2,
    };
    try {
      const res = await fetch(rpcUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.result) {
        const value = parseInt(result.result, 16);
        setFvTokenBalance(value.toString());
      } else {
        setFvTokenBalance('0');
      }
    } catch (err) {
      console.error('Failed to fetch fvToken balance:', err);
      setFvTokenBalance('Error');
    }
  };

  // ---------- Connect wallet ----------
  const connect = async () => {
    if (!sdk) return;
    const provider = sdk.getProvider();
    try {
      const accounts = await provider.request({ method: 'eth_requestAccounts' });
      setAccount(accounts[0]);
      await refreshTotalAssets();
      await refreshFvTokenBalance(accounts[0]);
    } catch (err) {
      console.error('Connection failed:', err);
    }
  };

  // ---------- Approve vault to spend MTK ----------
  const approve = async () => {
    if (!sdk || !account) return;
    setApproveStatus({ pending: true });
    setLoading(true);
    const provider = sdk.getProvider();
    const amount = '1000000000000000000'; // 1 MTK (18 decimals)
    const data = APPROVE_SELECTOR + padAddress(FORGE_VAULT_ADDRESS) + padAmount(amount);
    try {
      const txHash = await provider.request({
        method: 'eth_sendTransaction',
        params: [{
          from: account,
          to: MY_TOKEN_ADDRESS,
          data: data,
        }],
      });
      setApproveStatus({ pending: false, hash: txHash });
      console.log('Approve tx hash:', txHash);
      alert('Approve confirmed! You can now deposit.');
    } catch (err: any) {
      console.error(err);
      setApproveStatus({ pending: false, error: err.message });
      alert('Approve failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------- Deposit 1 MTK into the vault ----------
  const deposit = async () => {
    if (!sdk || !account) return;
    setDepositStatus({ pending: true });
    setLoading(true);
    const provider = sdk.getProvider();
    const amount = '1000000000000000000'; // 1 MTK
    const data = DEPOSIT_SELECTOR + padAmount(amount) + padAddress(account);
    try {
      const txHash = await provider.request({
        method: 'eth_sendTransaction',
        params: [{
          from: account,
          to: FORGE_VAULT_ADDRESS,
          data: data,
        }],
      });
      setDepositStatus({ pending: false, hash: txHash });
      console.log('Deposit tx hash:', txHash);
      alert('Deposit confirmed! Refreshing balances...');
      // Wait a few seconds for the transaction to settle, then refresh
      setTimeout(async () => {
        await refreshTotalAssets();
        if (account) await refreshFvTokenBalance(account);
      }, 10000);
    } catch (err: any) {
      console.error(err);
      setDepositStatus({ pending: false, error: err.message });
      alert('Deposit failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------- Withdraw 1 MTK (redeems shares) ----------
  const withdraw = async () => {
    if (!sdk || !account) return;
    setWithdrawStatus({ pending: true });
    setLoading(true);
    const provider = sdk.getProvider();
    const amount = '1000000000000000000'; // 1 MTK worth of shares
    const data = WITHDRAW_SELECTOR + padAmount(amount) + padAddress(account) + padAddress(account);
    try {
      const txHash = await provider.request({
        method: 'eth_sendTransaction',
        params: [{
          from: account,
          to: FORGE_VAULT_ADDRESS,
          data: data,
        }],
      });
      setWithdrawStatus({ pending: false, hash: txHash });
      console.log('Withdraw tx hash:', txHash);
      alert('Withdraw confirmed! Refreshing balances...');
      setTimeout(async () => {
        await refreshTotalAssets();
        if (account) await refreshFvTokenBalance(account);
      }, 10000);
    } catch (err: any) {
      console.error(err);
      setWithdrawStatus({ pending: false, error: err.message });
      alert('Withdraw failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Helper to render status message
  const renderStatus = (status: { pending: boolean; hash?: string; error?: string }, action: string) => {
    if (status.pending) return <span style={{ color: 'orange' }}>⏳ {action} pending...</span>;
    if (status.hash) return <span style={{ color: 'green' }}>✅ {action} confirmed: <a href={`https://sepolia.etherscan.io/tx/${status.hash}`} target="_blank" rel="noopener noreferrer">view on Etherscan</a></span>;
    if (status.error) return <span style={{ color: 'red' }}>❌ {action} failed: {status.error}</span>;
    return null;
  };

  // ---------- UI ----------
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>🏦 ForgeVault Dashboard</h1>
      {!account ? (
        <button onClick={connect} style={{ padding: '10px 20px', fontSize: '16px' }}>
          Connect MetaMask
        </button>
      ) : (
        <>
          <p><strong>Connected:</strong> {account.slice(0,6)}...{account.slice(-4)}</p>
          <p><strong>Total Assets (Underlying):</strong> {totalAssets ?? 'Loading...'} wei</p>
          <p><strong>Your fvToken Balance (Shares):</strong> {fvTokenBalance ?? 'Loading...'} wei</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button onClick={approve} disabled={loading}>Approve MTK</button>
            <button onClick={deposit} disabled={loading}>Deposit 1 MTK</button>
            <button onClick={withdraw} disabled={loading}>Withdraw 1 MTK</button>
          </div>
          <div style={{ marginTop: '10px' }}>
            {renderStatus(approveStatus, 'Approve')}
            {renderStatus(depositStatus, 'Deposit')}
            {renderStatus(withdrawStatus, 'Withdraw')}
          </div>
          <p style={{ fontSize: '12px', marginTop: '20px' }}>
            ⚠️ <strong>Important:</strong> First click <strong>Approve MTK</strong>, then <strong>Deposit 1 MTK</strong>.
            After deposit, your fvToken balance should increase. Withdraw to redeem shares back to MTK.
            Make sure you have enough Sepolia ETH for gas.
          </p>
        </>
      )}
    </div>
  );
}

export default App;
# 🏦 ForgeVault dApp (Frontend)

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

**Live Demo:** [forgevault-frontend.vercel.app](https://forgevault-frontend.vercel.app)

A complete decentralized application (dApp) frontend for the **ForgeVault ERC-4626 yield vault**. It allows users to connect their MetaMask wallet, deposit MTK test tokens, and withdraw assets on the Sepolia testnet.

---

## ✨ Features

- 🔐 **MetaMask Wallet Integration** – secure connection via MetaMask SDK.
- 📊 **Dashboard** – displays vault total assets (`totalAssets`) and your personal share (`fvToken`) balance.
- 🏦 **Deposit & Withdraw** – approve, deposit, and withdraw MTK tokens with real‑time status updates.
- ⛓️ **Sepolia Testnet** – fully functional on Ethereum Sepolia.

---

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Web3:** MetaMask SDK
- **Styling:** CSS Modules
- **Hosting:** Vercel

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- MetaMask extension installed in your browser

### Installation

```bash
git clone https://github.com/Virgillu/forgevault-frontend.git
cd forgevault-frontend
npm install
npm run dev

🧪 How to Test

To fully test deposit and withdraw, you need some MTK test tokens. As the contract owner, you can mint them using cast:

bash
cast send 0xF16eD8b9E44Fa707901031ACcf4Dd2Dac38C9c10 \
  "mint(address,uint256)" YOUR_WALLET_ADDRESS 1000000000000000000 \
  --rpc-url https://ethereum-sepolia.publicnode.com \
  --private-key YOUR_PRIVATE_KEY

After minting:

Click Connect MetaMask (make sure you are on Sepolia network).
Click Approve MTK – this allows the vault to spend your tokens.
Click Deposit 1 MTK – your MTK tokens are deposited, and you receive fvToken shares.
Click Withdraw 1 MTK – redeem your shares back to MTK tokens.
The dashboard will refresh automatically after each transaction.

📁 Project Structure

text
├── src/
│   ├── App.tsx          # Main component
│   ├── main.tsx         # Entry point
│   └── contracts/       # Contract addresses
├── public/
├── index.html
├── package.json
├── vite.config.ts
└── vercel.json

🔗 Related Links

Smart Contract Repository: Virgillu/ForgeVault
Deployed Contract (Sepolia): 0x610E80Db537f658da8157ACf3d1C7FD141E0Bf16
Live dApp: forgevault-frontend.vercel.app

📄 License

MIT License – see LICENSE file for details.


# 🏦 ForgeVault dApp

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

**Live Demo:** [forgevault-frontend.vercel.app](https://forgevault-frontend.vercel.app)

A complete frontend interface for the **ForgeVault ERC-4626 yield vault**. This dApp allows users to connect their MetaMask wallet, deposit MTK test tokens, earn yield, and withdraw assets – all on the Sepolia testnet.

## ✨ Features

- 🔐 **MetaMask Wallet Integration** – securely connect your Web3 wallet.
- 🏦 **Deposit & Withdraw** – interact with the ForgeVault smart contract.
- 📊 **Real-time Data** – view total vault assets and your personal share balance.
- ⛓️ **Sepolia Testnet** – fully functional on Ethereum Sepolia.

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Web3:** MetaMask SDK, ethers.js
- **Hosting:** Vercel

## 🚀 Getting Started

1. Clone the repository  
   `git clone https://github.com/Virgillu/forgevault-frontend.git`
2. Install dependencies  
   `npm install`
3. Run the development server  
   `npm run dev`

Open `http://localhost:5173` to see the app.

## 🧪 How to Test

1. Make sure you have **MetaMask** installed and switched to **Sepolia** network.
2. Mint some test MTK tokens (you are the contract owner):
   ```bash
   cast send 0xF16eD8b9E44Fa707901031ACcf4Dd2Dac38C9c10 \
     "mint(address,uint256)" YOUR_WALLET_ADDRESS 1000000000000000000 \
     --rpc-url https://ethereum-sepolia.publicnode.com \
     --private-key YOUR_PRIVATE_KEY

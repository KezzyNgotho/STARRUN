# StarRun - Push Chain Donut Testnet

This project has been migrated from Stacks blockchain to **Push Chain Donut Testnet** (EVM-compatible).

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
PRIVATE_KEY=your_private_key_here
PUSH_CHAIN_RPC=https://rpc.pushchain.io
PUSH_CHAIN_ID=1000
PUSH_CHAIN_TESTNET_RPC=https://rpc.testnet.pushchain.io
PUSH_CHAIN_TESTNET_ID=1001
```

### 3. Compile Contracts

```bash
npm run contracts:compile
```

### 4. Deploy to Push Chain

**Testnet:**
```bash
npm run contracts:deploy:push-testnet
```

**Mainnet:**
```bash
npm run contracts:deploy:push
```

## Contract Changes

### From Stacks Clarity to Solidity

The contracts have been converted from Stacks Clarity language to Solidity for EVM compatibility:

- **StarRunToken.clar** → **StarRunToken.sol** - ERC-20 like token contract
- **StarRunGame.clar** → **StarRunGame.sol** - Main game contract with quest functionality

### Key Features

- **EVM Compatible**: Deploy on Push Chain Donut Testnet and any EVM-compatible chain
- **Same Functionality**: All game features preserved
- **Quest System**: Complete quests to earn tokens
- **Score Submission**: Submit game scores and earn rewards
- **Token System**: STAR token with minting capabilities

## Development

### Test Locally

```bash
npx hardhat node
npm run contracts:test:hardhat
```

### Network Configuration

The Hardhat config supports:
- Push Chain Mainnet
- Push Chain Testnet
- Local Hardhat Network

## Deployment Info

**Network:** Push Chain Donut Testnet  
**Chain ID:** 42101  
**RPC:** https://evm.rpc-testnet-donut-node1.push.org/

After deployment, you'll receive:
- Token Contract Address
- Game Contract Address
- Deployment Info

Update your frontend to use the new contract addresses and web3 wallet connections instead of Stacks Connect.

## Migration Notes

- Contract addresses change (new deployment required)
- Wallet integration changes from Stacks Connect to MetaMask/WalletConnect
- Use Web3.js or Ethers.js instead of Stacks.js
- All contract calls now use standard EVM interface


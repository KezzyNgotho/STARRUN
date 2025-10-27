# Push Chain Donut Testnet Explorer Links

## Block Explorer
**URL:** https://evm-explorer-testnet.push.org

## Contract Links

### StarRunToken
**Address:** `0x461aDCB52C5ed6967Fa1c5B4379a4Bf4E70c2300`  
**View on Explorer:** https://evm-explorer-testnet.push.org/address/0x461aDCB52C5ed6967Fa1c5B4379a4Bf4E70c2300

### StarRunGame  
**Address:** `0xab8aF3bF6CA4E673601DFe1968A1eEA349CA8316`  
**View on Explorer:** https://evm-explorer-testnet.push.org/address/0xab8aF3bF6CA4E673601DFe1968A1eEA349CA8316

### Deployer Wallet
**Address:** `0xD9f1F07Bc95f8ADc3B0F62cB3F7E0b06Eb02373A`  
**View on Explorer:** https://evm-explorer-testnet.push.org/address/0xD9f1F07Bc95f8ADc3B0F62cB3F7E0b06Eb02373A

## What You Can See

On the explorer, you can view:
- ✅ Contract code (bytecode)
- ✅ Contract creation transaction
- ✅ All transactions involving the contract
- ✅ Internal transactions (contract-to-contract calls)
- ✅ Token balances
- ✅ Event logs
- ✅ Transaction history

## Verification Status

Currently, the contracts are **not verified**. This means:
- The bytecode is visible but not human-readable Solidity code
- You cannot interact with the contracts through the explorer UI

## How to Verify Your Contracts (Optional)

To make your contracts verifiable on the explorer:

1. **Via Hardhat Etherscan Plugin:**
   ```bash
   npm install --save-dev @nomicfoundation/hardhat-verify
   ```

2. **Add to hardhat.config.cjs:**
   ```javascript
   require("@nomicfoundation/hardhat-verify");
   ```

3. **Verify the contracts:**
   ```bash
   npx hardhat verify --network pushChainTestnet 0x461aDCB52C5ed6967Fa1c5B4379a4Bf4E70c2300
   npx hardhat verify --network pushChainTestnet 0xab8aF3bF6CA4E673601DFe1968A1eEA349CA8316 "0x461aDCB52C5ed6967Fa1c5B4379a4Bf4E70c2300"
   ```

## Quick Access

**Home:** https://evm-explorer-testnet.push.org  
**Search for your contracts directly using the addresses above!**


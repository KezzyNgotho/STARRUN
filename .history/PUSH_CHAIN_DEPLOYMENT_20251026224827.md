# StarRun Deployment on Push Chain Donut Testnet

## Deployment Information

**Network:** Push Chain Donut Testnet  
**Chain ID:** 42101  
**RPC Endpoint:** https://evm.rpc-testnet-donut-node1.push.org/  
**Deployment Date:** October 26, 2025

### Contract Addresses

#### StarRunToken (Token Contract)
```
Address: 0x461aDCB52C5ed6967Fa1c5B4379a4Bf4E70c2300
```

**Functions:**
- `transfer(address recipient, uint256 amount)` - Transfer tokens
- `transferFrom(address sender, address recipient, uint256 amount)` - Transfer with allowance
- `approve(address spender, uint256 amount)` - Approve spender
- `mint(address recipient, uint256 amount)` - Mint tokens (game contract only)
- `getBalance(address owner)` - Get user balance
- `getTokenInfo()` - Get token details
- `setGameContract(address contractAddr)` - Set game contract (owner only)

#### StarRunGame (Game Contract)
```
Address: 0xab8aF3bF6CA4E673601DFe1968A1eEA349CA8316
```

**Functions:**
- `submitGameScore(uint256 score)` - Submit score and earn tokens
- `claimQuestReward(uint256 questId)` - Claim completed quest rewards
- `buyLifeline()` - Purchase extra life
- `createQuest(string title, string description, uint8 questType, uint256 rewardAmount, uint256 targetScore)` - Create quest (owner only)
- `initializeDefaultQuests()` - Initialize default quests (owner only)
- `getUserStats(address user)` - Get user statistics
- `getQuest(uint256 questId)` - Get quest details

### Deployer Information

**Deployer Address:** `0xD9f1F07Bc95f8ADc3B0F62cB3F7E0b06Eb02373A`  
**Balance at Deployment:** 11.94 ETH

### Setup Status

✅ Token Contract Deployed  
✅ Game Contract Deployed  
✅ Inter-contract communication configured  
✅ Default quest initialized ("First Score" - Score 100 points to earn 50 STAR tokens)

### Quest Details

**Quest #1: "First Score"**
- Description: Score your first 100 points in the game
- Type: Score-based quest
- Target Score: 100 points
- Reward: 50 STAR tokens

### How to Add to MetaMask

1. Open MetaMask
2. Click "Add Network" or "Networks" dropdown
3. Click "Add a network manually"
4. Fill in the following:
   - **Network Name:** Push Chain Donut Testnet
   - **RPC URL:** https://evm.rpc-testnet-donut-node1.push.org/
   - **Chain ID:** 42101
   - **Currency Symbol:** PUSH
   - **Block Explorer URL:** (leave blank if not available)

### Interacting with Contracts

You can now interact with these contracts using:
- MetaMask (Connect to Push Chain Donut Testnet network)
- Hardhat console
- Web3 libraries (ethers.js, web3.js)

### Next Steps

1. Update your frontend to connect to Push Chain Donut Testnet
2. Replace Stacks Connect with MetaMask/WalletConnect
3. Update contract addresses in your application
4. Start testing game features on the blockchain!


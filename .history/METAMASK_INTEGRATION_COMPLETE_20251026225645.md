# ✅ MetaMask Integration Complete for StarRun Game

## Summary of Changes

### 1. ✅ Files Created/Updated

**New Files:**
- `src/contexts/MetaMaskContext.tsx` - MetaMask wallet context
- `src/config/contracts.ts` - Contract addresses and ABIs
- `public/scripts/walletBridge.js` - Updated to use MetaMask

**Updated Files:**
- `src/components/WalletButton.tsx` - Uses MetaMask
- `src/App.tsx` - Exposes MetaMask wallet to window

### 2. ✅ Contract Integration Points

The following game functions now use MetaMask:

1. **Save Me / Buy Lifeline** → Calls `callStacksBuyLife()` → MetaMask → `StarRunGame.buyLifeline()`
2. **Submit Score** → Calls `callStacksFinalize()` → MetaMask → `StarRunGame.submitGameScore(score)`
3. **Claim Reward** → Calls `callStacksClaim()` → MetaMask → `StarRunGame.claimQuestReward(questId)`

### 3. ✅ How It Works

```
Game Action (e.g., "Save Me")
  ↓
walletBridge.js catches the call
  ↓
Checks if MetaMask is connected
  ↓
Calls window.metaMaskWallet.callContract()
  ↓
MetaMask popup appears
  ↓
User confirms transaction
  ↓
Transaction sent to Push Chain
  ↓
Success message shown
```

## Testing the Integration

### Step 1: Connect MetaMask
1. Open your app in browser
2. Click "Connect Wallet"
3. Approve connection in MetaMask
4. Verify you're on Push Chain Donut Testnet (Chain ID: 42101)

### Step 2: Test Save Me (Buy Lifeline)
1. Start playing the game
2. When you die, click "Save Me"
3. MetaMask will popup asking to confirm transaction
4. Confirm the transaction
5. You'll get an extra life!

### Step 3: Test Score Submission
1. Play the game and get a score
2. Click "END GAME" or "Finalize Score"
3. MetaMask will popup for `submitGameScore`
4. Confirm the transaction
5. Your score will be recorded on Push Chain

## Key Contract Functions

### StarRunGame Contract
```solidity
// Submit your score and earn tokens
function submitGameScore(uint256 score) → Earns tokens based on score

// Claim quest rewards
function claimQuestReward(uint256 questId) → Mints reward tokens

// Buy extra life (Save Me)
function buyLifeline() → Adds extra life to your game
```

## Deployed Contracts on Push Chain Donut Testnet

- **StarRunToken:** `0x461aDCB52C5ed6967Fa1c5B4379a4Bf4E70c2300`
- **StarRunGame:** `0xab8aF3bF6CA4E673601DFe1968A1eEA349CA8316`

## Troubleshooting

**"MetaMask not detected"**
- Install MetaMask from https://metamask.io
- Refresh the page

**"Wrong Network"**
- Switch to Push Chain Donut Testnet (Chain ID: 42101)
- Add network manually if needed

**"Transaction Failed"**
- Check you have enough ETH on Push Chain
- Check browser console for error details
- Verify contract addresses are correct

**Game not showing Save Me**
- Make sure MetaMask is connected
- Check console for errors
- Verify `window.metaMaskWallet` is available

## Next Steps

The integration is complete! You can now:
1. ✅ Connect MetaMask
2. ✅ Buy lifelines (Save Me)
3. ✅ Submit scores
4. ✅ Claim rewards

All interactions use MetaMask and Push Chain Donut Testnet!


# What Happens When You Click "Connect Wallet"

## Step-by-Step User Experience

### 1. **Button Click** 
You click the "Connect Wallet" button

### 2. **Wallet Detection**
- ✅ If MetaMask is installed → MetaMask popup appears
- ✅ If Coinbase Wallet is installed → Coinbase popup appears  
- ✅ If any Web3 wallet is installed → That wallet's popup appears
- ❌ If no wallet is installed → Alert: "Please install a Web3 wallet"

### 3. **MetaMask Popup** (Most Common Scenario)
MetaMask extension popup opens showing:
```
🔗 Connect to StarRun?
   [Connect] [Cancel]

Network: Push Chain Donut Testnet (42101)
Account: 0xD9f1F07B...
```

### 4. **User Clicks "Connect"**
- MetaMask connects your wallet
- Your address appears in the button
- Balance is shown

### 5. **Network Check**
The app checks if you're on the correct network:

**If on Push Chain (Chain ID: 42101):**
```
✅ Connected successfully!
- Address: 0xD9f1F07B...73A
- Network: Push Chain Donut Testnet
- Balance: 11.94 ETH
```

**If on wrong network (e.g., Ethereum Mainnet):**
```
⚠️ Current Network: Ethereum Mainnet (1)
⚠️ Required Network: Push Chain Donut Testnet (42101)

Would you like to switch to Push Chain Donut Testnet?
[Yes] [No]
```

### 6. **Network Switching** (If Needed)
If you click "Yes":
1. MetaMask adds Push Chain network
2. MetaMask switches to Push Chain
3. Page reloads automatically
4. Reconnects on new network

### 7. **Success!** 🎉
```
✅ Connected to Push Chain Donut Testnet
✅ Wallet: 0xD9f1F07B...73A
✅ Balance: 11.94 PUSH
```

Button changes to show:
```
[ETH: 11.9400] [0xD9f1...73A] [Disconnect Icon]
```

## After Connection

### ✅ What You Can Do:
1. **Play the game** - Start playing StarRun
2. **Buy lifelines** - Click "Save Me" (costs 10 STAR tokens)
3. **Submit scores** - Your scores saved to Push Chain
4. **Claim rewards** - Get quest rewards as tokens

### 🔄 What Happens in the Background:
- Auto-refresh balance every 30 seconds
- Listen for account changes (if you switch accounts)
- Listen for network changes (if you switch networks)
- Maintain connection across page reloads

## Error Scenarios

### Scenario 1: No Wallet Installed
```
Alert: "Please install a Web3 wallet (MetaMask, Coinbase Wallet, etc.)"
→ Redirects to https://metamask.io if user clicks OK
```

### Scenario 2: User Rejects Connection
```
User clicks "Cancel" in MetaMask
→ No connection, button stays as "Connect Wallet"
```

### Scenario 3: Wrong Network
```
User on Ethereum Mainnet
→ Prompt to switch to Push Chain
→ If refused, warns but allows connection
```

### Scenario 4: Transaction Needed (Next Step)
```
When you click "Save Me" or "Submit Score"
→ MetaMask popup appears for transaction approval
→ Shows gas fee
→ You approve/reject transaction
```

## Expected Outcome

After clicking "Connect Wallet" and approving:

**Button changes from:**
```
[👛 Connect Wallet]
```

**To:**
```
Balance: 11.9400 ETH    [0xD9f1...73A]  [Disconnect Icon]
```

**Console shows:**
```
✅ Wallet connected: { address: '0xD9f1...73A', chainId: 42101 }
```

**You're now ready to:**
- ✅ Play the game
- ✅ Interact with blockchain
- ✅ Use all game features with Push Chain!

## Quick Test

Try it now:
1. Click "Connect Wallet"
2. Check MetaMask popup
3. Click "Connect" or "Approve"
4. See your address in the button
5. Start playing!

That's what you should expect! 🎉


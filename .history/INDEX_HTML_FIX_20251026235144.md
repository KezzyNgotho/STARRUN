# Fixed: index.html Buttons Now Show Selector

## What Was Wrong

The `index.html` file had multiple buttons with:
```html
onclick="window.connectWallet()"
```

This **bypassed the wallet selector** and went straight to MetaMask!

## What I Fixed

### ✅ Updated `window.connectWallet()` in App.tsx

Now when buttons in `index.html` call `window.connectWallet()`:

**Before:**
```
HTML Button → window.connectWallet() → MetaMask popup (skip selector)
```

**After:**
```
HTML Button → window.connectWallet() → Find React button → Click it → Selector opens!
```

### New Flow:

1. **HTML button calls `window.connectWallet()`**
2. **Function looks for React WalletButton**
3. **Clicks it programmatically**
4. **Selector modal opens** ✅
5. User picks wallet
6. MetaMask popup opens

## Buttons Fixed

All these buttons in `index.html` now show selector:
- ✅ Main menu "Connect Wallet" button
- ✅ Settings "Connect Wallet" button
- ✅ Reward "Connect Wallet" button

## Try It Now!

1. Click ANY "Connect Wallet" button
2. **Selector modal appears** 🎯
3. Pick your wallet
4. MetaMask popup opens

No more direct MetaMask popup! The selector ALWAYS shows first! 🎉


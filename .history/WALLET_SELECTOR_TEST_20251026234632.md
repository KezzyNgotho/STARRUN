# Wallet Selector Test Guide

## How to Test

1. **Open browser console** (F12)
2. **Click "Connect Wallet"** button
3. **Check console logs:**
   ```
   🔘 Connect Wallet clicked, opening selector...
   🎯 Rendering WalletSelector modal...
   🎨 WalletSelector rendering...
   ```

4. **You should see:**
   - Console logs above
   - A modal overlay with dark background
   - A dialog box with wallet options
   - Close button (X) in top right

## If Modal Doesn't Show

### Check 1: Is WalletButton being used?
- Is the button visible on screen?
- Does it say "Connect Wallet"?

### Check 2: Check React DevTools
- Open React DevTools
- Look for `<WalletSelector>` component
- Is it mounted?

### Check 3: Check z-index
- Modal has `z-50`
- Should be on top of everything

### Check 4: CSS Issues
- Check if Tailwind is working
- Look for any CSS errors

## Debug Commands

In browser console:
```javascript
// Check if modal is in DOM
document.querySelector('[class*="fixed inset-0"]')

// Check React state
window.React

// Force show selector
window.showWalletSelector = true
```

## Expected Modal Content

```
┌─────────────────────────────────────┐
│                    X                │
│         Connect Wallet              │
│   Choose your preferred wallet:      │
│                                     │
│  [🦊] MetaMask        Ready         │
│  [🔷] Coinbase        Install       │
│  [💙] Trust           Install       │
│  [🦁] Brave           Install       │
│  [🔗] WalletConnect   Available     │
│                                     │
│ ⚡ Universal Wallet Support         │
└─────────────────────────────────────┘
```

## Quick Fix

If selector doesn't show, try:
1. Hard refresh (Ctrl+F5)
2. Clear cache
3. Check browser console for errors
4. Verify WalletSelector is imported

The selector should definitely appear when you click "Connect Wallet"!


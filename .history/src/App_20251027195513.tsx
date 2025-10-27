import React, { useEffect } from 'react';
import { 
  PushUniversalWalletProvider,
  PushUniversalAccountButton,
  usePushWalletContext,
  PushUI,
} from '@pushchain/ui-kit';

// Inner component that uses the wallet context
const AppContent = () => {
  const context = usePushWalletContext();
  
  useEffect(() => {
    // Expose wallet to global scope for walletBridge.js
    if (context?.account) {
      window.pushWallet = context.account;
      window.metaMaskWallet = context.account;
    }
  }, [context?.account]);
  
  return (
    <div className="App">
      {/* Render Push Universal Account Button - Visible for interaction */}
      <div id="walletArea" style={{ 
        position: 'fixed',
        top: '10px',
        right: '10px',
        zIndex: 10000
      }}>
        <PushUniversalAccountButton />
            </div>
            </div>
  );
};

function App() {
  // Define Wallet Config
  const walletConfig = {
    network: PushUI.CONSTANTS.PUSH_NETWORK.TESTNET,
  };

  return (
    <PushUniversalWalletProvider config={walletConfig}>
      <AppContent />
    </PushUniversalWalletProvider>
  );
}

export default App;

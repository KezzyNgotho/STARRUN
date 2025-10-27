import React, { useEffect } from 'react';
import { 
  PushUniversalWalletProvider,
  PushUniversalAccountButton,
  usePushWalletContext,
  PushUI,
} from '@pushchain/ui-kit';

function App() {
  // Define Wallet Config
  const walletConfig = {
    network: PushUI.CONSTANTS.PUSH_NETWORK.TESTNET,
  };

  return (
    <PushUniversalWalletProvider config={walletConfig}>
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
    </PushUniversalWalletProvider>
  );
}

export default App;

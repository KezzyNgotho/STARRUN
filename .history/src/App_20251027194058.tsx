import React from 'react';
import { 
  PushUniversalWalletProvider,
  PushUniversalAccountButton,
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
        {/* Render Push Universal Account Button */}
        <div id="walletArea-wrapper" style={{ display: 'none' }}>
          {typeof document !== 'undefined' && (
            <div id="walletArea">
              <PushUniversalAccountButton />
            </div>
          )}
        </div>
      </div>
    </PushUniversalWalletProvider>
  );
}

export default App;

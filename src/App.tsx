import { useEffect } from 'react';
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
    console.log('🔍 AppContent - Wallet context:', context);
    console.log('🔍 AppContent - Universal Account:', context?.universalAccount);
    console.log('🔍 AppContent - Connection Status:', context?.connectionStatus);
    
    // Use connectionStatus to determine if connected
    const isConnected = context?.connectionStatus === 'connected' && context?.universalAccount !== null;
    
    // Expose wallet to global scope for walletBridge.js
    if (isConnected) {
      console.log('✅ Wallet connected, exposing to global scope');
      (window as any).pushWallet = context;
      (window as any).metaMaskWallet = context;
      (window as any).isWalletConnected = true;
    } else {
      console.log('❌ Wallet not connected');
      (window as any).isWalletConnected = false;
    }
    
    // Update UI based on wallet connection state
    const updateWalletUI = () => {
      const connectButtons = document.querySelectorAll('.connectButton');
      const walletStatusElements = document.querySelectorAll('#walletStatus, #walletRewardStatus, #walletStatusText');
      
      if (isConnected) {
        console.log('✅ Wallet connected - hiding buttons');
        
        // Wallet is connected - hide ALL connect buttons
        connectButtons.forEach(btn => {
          (btn as HTMLElement).style.display = 'none';
        });
        
        walletStatusElements.forEach(el => {
          if (el) {
            el.textContent = 'Connected';
            el.classList.add('connected');
            el.classList.remove('disconnected');
          }
        });
        
        // Show wallet address if available
        const walletAddressText = document.getElementById('walletAddressText');
        if (walletAddressText && context?.universalAccount?.address) {
          const shortAddress = `${context.universalAccount.address.slice(0, 6)}...${context.universalAccount.address.slice(-4)}`;
          walletAddressText.textContent = shortAddress;
        }
        
        // Update wallet status indicator
        const walletStatusIndicator = document.getElementById('walletStatusIndicator');
        if (walletStatusIndicator) {
          walletStatusIndicator.classList.remove('disconnected');
          walletStatusIndicator.classList.add('connected');
        }
      } else {
        console.log('❌ Wallet not connected - showing buttons');
        
        // Wallet is not connected - show connect buttons
        connectButtons.forEach(btn => {
          (btn as HTMLElement).style.display = '';
        });
        
        walletStatusElements.forEach(el => {
          if (el) {
            el.textContent = 'Not Connected';
            el.classList.remove('connected');
            el.classList.add('disconnected');
          }
        });
        
        // Hide wallet address
        const walletAddressText = document.getElementById('walletAddressText');
        if (walletAddressText) {
          walletAddressText.textContent = '';
        }
        
        // Update wallet status indicator
        const walletStatusIndicator = document.getElementById('walletStatusIndicator');
        if (walletStatusIndicator) {
          walletStatusIndicator.classList.remove('connected');
          walletStatusIndicator.classList.add('disconnected');
        }
      }
    };
    
    // Update UI initially
    updateWalletUI();
    
    // Update UI periodically to catch changes
    const updateInterval = setInterval(updateWalletUI, 1000);
    
    return () => clearInterval(updateInterval);
  }, [context?.connectionStatus, context?.universalAccount]);
  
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

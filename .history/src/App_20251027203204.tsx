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
    console.log('🔍 AppContent - Wallet context:', context);
    console.log('🔍 AppContent - Account:', context?.account);
    
    // Expose wallet to global scope for walletBridge.js
    if (context?.account) {
      console.log('✅ Wallet connected, exposing to global scope');
      window.pushWallet = context.account;
      window.metaMaskWallet = context.account;
      
      // Set connected flag
      window.isWalletConnected = true;
    } else {
      console.log('❌ Wallet not connected');
      window.isWalletConnected = false;
    }
    
    // Update UI based on wallet connection state
    const updateWalletUI = () => {
      const connectButtons = document.querySelectorAll('.connectButton');
      const walletStatusElements = document.querySelectorAll('#walletStatus, #walletRewardStatus, #walletStatusText');
      
      console.log('🔍 Updating wallet UI - account:', context?.account?.address);
      
      if (context?.account?.address) {
        console.log('✅ Wallet connected - hiding buttons');
        
        // Wallet is connected - hide ALL connect buttons
        connectButtons.forEach(btn => {
          console.log('🫥 Hiding button:', btn);
          btn.style.display = 'none'; // Use style.display instead of class
        });
        
        walletStatusElements.forEach(el => {
          if (el) {
            el.textContent = 'Connected';
            el.classList.add('connected');
            el.classList.remove('disconnected');
          }
        });
        
        // Show wallet address
        const walletAddressText = document.getElementById('walletAddressText');
        if (walletAddressText && context.account.address) {
          const shortAddress = `${context.account.address.slice(0, 6)}...${context.account.address.slice(-4)}`;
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
          console.log('👁️ Showing button:', btn);
          btn.style.display = ''; // Reset to default display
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
    
    // Update UI initially and whenever account changes
    updateWalletUI();
    
    // Update UI periodically to catch changes
    const updateInterval = setInterval(updateWalletUI, 1000);
    
    return () => clearInterval(updateInterval);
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

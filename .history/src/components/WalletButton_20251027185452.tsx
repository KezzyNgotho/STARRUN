import React, { useState, useEffect } from 'react';
import { Wallet, LogOut } from 'lucide-react';
import { NeonButton } from './ui/neon-button';
import { usePushWalletContext } from '../contexts/PushWalletProvider';
import { WalletSelector } from './WalletSelector';

export const WalletButton: React.FC = () => {
  const { 
    isConnected, 
    address, 
    balance, 
    connectWallet, 
    disconnectWallet, 
    isConnecting,
    switchToPushChain,
    chainId 
  } = usePushWalletContext();
  const [localConnecting, setLocalConnecting] = useState(false);
  const [showWalletSelector, setShowWalletSelector] = useState(false);

  // Listen for openWalletSelector event from HTML buttons
  useEffect(() => {
    const handleOpenSelector = () => {
      console.log('🎯 Event received: openWalletSelector');
      console.log('🎯 Current state - isConnected:', isConnected, 'showWalletSelector:', showWalletSelector);
      if (!isConnected) {
        console.log('🎯 Setting showWalletSelector to TRUE');
        setShowWalletSelector(true);
        console.log('✅ Selector should now be visible - showWalletSelector set to TRUE');
      } else {
        console.log('⚠️ Wallet already connected, ignoring selector request');
      }
    };
    
    console.log('🎯 Adding event listener for openWalletSelector');
    window.addEventListener('openWalletSelector', handleOpenSelector);
    return () => {
      console.log('🎯 Removing event listener for openWalletSelector');
      window.removeEventListener('openWalletSelector', handleOpenSelector);
    };
  }, [isConnected, showWalletSelector]);

  const handleConnect = async (walletType?: string) => {
    setLocalConnecting(true);
    try {
      // Try to connect wallet
      await connectWallet();

      // Check if we're on the correct network
      if (chainId !== 42101) {
        const switchConfirm = confirm(
          `Please switch to Push Chain Donut Testnet (Chain ID: 42101) to use StarRun. Would you like to switch now?`
        );
        if (switchConfirm && switchToPushChain) {
          await switchToPushChain();
        }
      }
      
      setShowWalletSelector(false);
    } catch (error) {
      console.error('Wallet connection error:', error);
      alert('Failed to connect wallet: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
    setLocalConnecting(false);
  };

  const handleWalletSelect = async (walletType: string) => {
    console.log('✅ Wallet selected in selector:', walletType);
    console.log('⏸️ About to close selector and connect...');
    
    // Close selector 
    setShowWalletSelector(false);
    
    // Small delay to ensure modal closes before connecting
    setTimeout(async () => {
      try {
        // Check if wallet is available
        const { ethereum } = window as any;
        
        if (!ethereum) {
          alert(`Please install ${walletType === 'metamask' ? 'MetaMask' : walletType === 'coinbase' ? 'Coinbase Wallet' : 'a wallet'} first!`);
          return;
        }
        
        // Connect the wallet
        console.log('🔗 Now connecting to', walletType);
        await handleConnect(walletType);
      } catch (error) {
        console.error('❌ Connection failed:', error);
      }
    }, 100);
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const connecting = isConnecting || localConnecting;

  if (!isConnected) {
    return (
      <>
        <NeonButton
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('🔘 Connect Wallet clicked, opening selector...');
            console.log('🔘 Current state showWalletSelector:', showWalletSelector);
            setShowWalletSelector(true);
            console.log('🔘 Setting showWalletSelector to true');
          }}
          disabled={connecting}
          className="gap-2"
        >
          <Wallet className="w-4 h-4" />
          {connecting ? 'Connecting...' : 'Connect Wallet'}
        </NeonButton>
        
        {showWalletSelector && (
          <>
            {console.log('🎯 CONDITIONAL: showWalletSelector is TRUE, rendering modal')}
            {console.log('🎯 About to render <WalletSelector /> with props')}
            <WalletSelector
              onSelectWallet={(walletType) => {
                console.log('🎯 Wallet selected:', walletType);
                handleWalletSelect(walletType);
              }}
              onClose={() => {
                console.log('❌ Closing wallet selector...');
                setShowWalletSelector(false);
              }}
            />
          </>
        )}
      </>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <div className="text-right">
        <div className="text-sm text-gray-500">Balance</div>
        <div className="text-lg font-bold text-blue-600">
          {balance ? parseFloat(balance).toFixed(4) : '0.0000'} ETH
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm text-gray-500">Connected</div>
        <div className="text-sm font-mono text-blue-600">
          {address ? truncateAddress(address) : 'Loading...'}
        </div>
      </div>
      <NeonButton
        variant="ghost"
        size="icon"
        onClick={disconnectWallet}
        className="ml-2"
        title="Disconnect Wallet"
      >
        <LogOut className="w-4 h-4" />
      </NeonButton>
    </div>
  );
};

// Add display name for React Fast Refresh
WalletButton.displayName = 'WalletButton';
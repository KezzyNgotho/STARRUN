import React, { useState } from 'react';
import { Wallet, LogOut } from 'lucide-react';
import { NeonButton } from './ui/neon-button';
import { useMetaMask } from '../contexts/MetaMaskContext';
import { PUSH_CHAIN_CONFIG, isMetaMaskInstalled } from '../config/contracts';

export const WalletButton: React.FC = () => {
  const { 
    isConnected, 
    address, 
    balance, 
    connectWallet, 
    disconnectWallet, 
    isConnecting,
    switchToPushChain,
    networkChainId 
  } = useMetaMask();
  const [localConnecting, setLocalConnecting] = useState(false);

  const handleConnect = async () => {
    setLocalConnecting(true);
    try {
      // Check if MetaMask is installed
      if (!isMetaMaskInstalled()) {
        alert('Please install MetaMask to connect your wallet!');
        window.open('https://metamask.io/', '_blank');
        return;
      }

      // Try to connect wallet
      await connectWallet();

      // Check if we're on the correct network
      if (networkChainId !== 42101) {
        const switchConfirm = confirm(
          `Please switch to Push Chain Donut Testnet (Chain ID: 42101) to use StarRun. Would you like to switch now?`
        );
        if (switchConfirm) {
          await switchToPushChain();
        }
      }
    } catch (error) {
      console.error('Wallet connection error:', error);
      alert('Failed to connect wallet: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
    setLocalConnecting(false);
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const connecting = isConnecting || localConnecting;

  if (!isConnected) {
    return (
      <NeonButton
        onClick={handleConnect}
        disabled={connecting}
        className="gap-2"
      >
        <Wallet className="w-4 h-4" />
        {connecting ? 'Connecting...' : 'Connect Wallet'}
      </NeonButton>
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
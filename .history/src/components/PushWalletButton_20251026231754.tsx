import React from 'react';
import { Wallet, LogOut } from 'lucide-react';
import { NeonButton } from './ui/neon-button';
import { usePushWalletContext } from '../contexts/PushWalletProvider';

export const PushWalletButton: React.FC = () => {
  const { 
    isConnected, 
    address, 
    balance, 
    connectWallet, 
    disconnectWallet, 
    isConnecting,
    chainId 
  } = usePushWalletContext();

  const handleConnect = async () => {
    try {
      await connectWallet();

      // Check if we're on the correct network
      if (chainId !== 42101) {
        alert('Please switch to Push Chain Donut Testnet to use StarRun.');
      }
    } catch (error) {
      console.error('Wallet connection error:', error);
      alert('Failed to connect wallet. Please try again.');
    }
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (!isConnected) {
    return (
      <NeonButton
        onClick={handleConnect}
        disabled={isConnecting}
        className="gap-2"
      >
        <Wallet className="w-4 h-4" />
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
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
PushWalletButton.displayName = 'PushWalletButton';


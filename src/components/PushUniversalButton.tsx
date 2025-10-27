import React from 'react';
import { Wallet, LogOut } from 'lucide-react';
import { usePushWalletContext } from '../contexts/PushWalletProvider';
import { NeonButton } from './ui/neon-button';

/**
 * Push Universal Wallet Connect Button
 * Uses official Push Chain UI Kit implementation
 */
export const PushUniversalButton: React.FC = () => {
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
    } catch (error) {
      console.error('Connection error:', error);
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
  };

  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  // Not connected state - show connect button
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

  // Connected state - show address, balance, disconnect
  return (
    <div className="flex items-center gap-4">
      <div className="text-right">
        <div className="text-sm text-gray-500">Balance</div>
        <div className="text-lg font-bold text-blue-600">
          {balance ? parseFloat(balance).toFixed(4) : '0.0000'} PUSH
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm text-gray-500">Address</div>
        <div className="text-sm font-mono text-blue-600">
          {address ? truncateAddress(address) : 'Loading...'}
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm text-gray-500">Network</div>
        <div className="text-sm font-semibold text-green-600">
          Push Chain
        </div>
      </div>
      <NeonButton
        variant="ghost"
        size="icon"
        onClick={handleDisconnect}
        title="Disconnect"
      >
        <LogOut className="w-4 h-4" />
      </NeonButton>
    </div>
  );
};

export default PushUniversalButton;


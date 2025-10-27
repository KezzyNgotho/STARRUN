import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESSES, PUSH_CHAIN_CONFIG } from '../config/contracts';

// Push Chain UI Kit imports
import {
  PushUniversalWalletProvider as PushProvider,
  usePushWalletContext as usePushWallet,
  PushUI,
} from '@pushchain/ui-kit';

interface PushWalletContextType {
  // State
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  address: string | null;
  balance: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  chainId: number | null;
  
  // Actions
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchToPushChain: () => Promise<void>;
  refreshBalance: () => Promise<void>;
}

const PushWalletContext = createContext<PushWalletContextType | undefined>(undefined);

export const usePushWalletContext = () => {
  const context = useContext(PushWalletContext);
  if (context === undefined) {
    throw new Error('usePushWalletContext must be used within a PushWalletProvider');
  }
  return context;
};

// Inner provider that uses Push UI Kit
const PushWalletProviderInner: React.FC<{ children: ReactNode }> = ({ children }) => {
  const pushWallet = usePushWallet();
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);

  const isConnected = !!address && !!provider && !!signer;

  // Connect wallet using Push UI Kit
  const connectWallet = useCallback(async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // Use Push UI Kit's connection method
      const wallet = await pushWallet.connect();
      
      if (!wallet) {
        throw new Error('Wallet connection failed');
      }

      // Create ethers provider from push wallet
      const pushProvider = wallet.provider;
      const pushSigner = await pushProvider.getSigner();
      const network = await pushProvider.getNetwork();
      const userAddress = await pushSigner.getAddress();
      const userBalance = await pushProvider.getBalance(userAddress);

      setProvider(pushProvider);
      setSigner(pushSigner);
      setAddress(userAddress);
      setChainId(Number(network.chainId));
      setBalance(ethers.formatEther(userBalance));

      console.log('✅ Push wallet connected:', { 
        address: userAddress, 
        chainId: network.chainId 
      });
    } catch (err: any) {
      console.error('❌ Wallet connection failed:', err);
      setError(err.message || 'Failed to connect wallet');
      throw err;
    } finally {
      setIsConnecting(false);
    }
  }, [pushWallet]);

  // Disconnect wallet
  const disconnectWallet = useCallback(async () => {
    try {
      await pushWallet.disconnect();
    } catch (err) {
      console.error('Disconnect error:', err);
    }
    setProvider(null);
    setSigner(null);
    setAddress(null);
    setBalance(null);
    setChainId(null);
    setError(null);
    console.log('🔌 Wallet disconnected');
  }, [pushWallet]);

  // Switch to Push Chain
  const switchToPushChain = useCallback(async () => {
    try {
      await pushWallet.switchNetwork(PushUI.CONSTANTS.PUSH_NETWORK.TESTNET);
    } catch (err: any) {
      throw new Error('Failed to switch network');
    }
  }, [pushWallet]);

  // Refresh balance
  const refreshBalance = useCallback(async () => {
    if (!provider || !address) return;
    try {
      const balance = await provider.getBalance(address);
      setBalance(ethers.formatEther(balance));
    } catch (err) {
      console.error('Failed to refresh balance:', err);
    }
  }, [provider, address]);

  const value: PushWalletContextType = {
    provider,
    signer,
    address,
    balance,
    isConnected,
    isConnecting,
    error,
    chainId,
    connectWallet,
    disconnectWallet,
    switchToPushChain,
    refreshBalance,
  };

  return (
    <PushWalletContext.Provider value={value}>
      {children}
    </PushWalletContext.Provider>
  );
};

// Main Push Wallet Provider Component
interface PushWalletProviderProps {
  children: ReactNode;
}

export const PushWalletProvider: React.FC<PushWalletProviderProps> = ({ children }) => {
  const walletConfig = {
    network: PushUI.CONSTANTS.PUSH_NETWORK.TESTNET,
    autoConnect: true,
  };

  return (
    <PushProvider config={walletConfig}>
      <PushWalletProviderInner>
        {children}
      </PushWalletProviderInner>
    </PushProvider>
  );
};

export default PushWalletProvider;


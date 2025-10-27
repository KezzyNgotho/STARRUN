import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESSES, PUSH_CHAIN_CONFIG } from '../config/contracts';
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
  const { connect, disconnect, account } = usePushWallet();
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
      // Use Push UI Kit's connect method
      await connect();
      
      // Create ethers provider from window.ethereum
      const { ethereum } = window as any;
      if (ethereum) {
        const browserProvider = new ethers.BrowserProvider(ethereum);
        const browserSigner = await browserProvider.getSigner();
        const network = await browserProvider.getNetwork();
        const userAddress = await browserSigner.getAddress();
        const userBalance = await browserProvider.getBalance(userAddress);

        setProvider(browserProvider);
        setSigner(browserSigner);
        setAddress(userAddress);
        setChainId(Number(network.chainId));
        setBalance(ethers.formatEther(userBalance));

        console.log('✅ Wallet connected via Push UI Kit:', { 
          address: userAddress, 
          chainId: network.chainId 
        });
      }
    } catch (err: any) {
      console.error('❌ Wallet connection failed:', err);
      setError(err.message || 'Failed to connect wallet');
      
      // Show helpful error to user
      if (!window.ethereum) {
        alert('Please install a Web3 wallet (MetaMask, Coinbase Wallet, etc.) to connect!\n\nWe recommend MetaMask for the best experience.');
        window.open('https://metamask.io', '_blank');
      }
      
      throw err;
    } finally {
      setIsConnecting(false);
    }
  }, [connect]);

  // Disconnect wallet
  const disconnectWallet = useCallback(async () => {
    try {
      await disconnect();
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
  }, [disconnect]);

  // Switch to Push Chain
  const switchToPushChain = useCallback(async () => {
    const { ethereum } = window as any;
    if (!ethereum) throw new Error('Wallet not detected');

    try {
      await ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [PUSH_CHAIN_CONFIG],
      });
      
      // Reload to reconnect on new network
      window.location.reload();
    } catch (error: any) {
      if (error.code !== 4902) {
        throw error;
      }
    }
  }, []);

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

  // Update address when Push account changes
  useEffect(() => {
    if (account) {
      setAddress(account);
    }
  }, [account]);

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


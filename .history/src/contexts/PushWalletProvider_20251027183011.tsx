import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESSES, PUSH_CHAIN_CONFIG } from '../config/contracts';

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

// Inner provider that uses standard Web3 wallet
const PushWalletProviderInner: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);

  const isConnected = !!address && !!provider && !!signer;

  // Connect wallet using universal Web3 provider (not MetaMask specific)
  const connectWallet = useCallback(async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // Universal Web3 wallet detection (not MetaMask specific)
      const { ethereum } = window as any;
      if (!ethereum) {
        const installMessage = 'Please install a Web3 wallet to connect to Push Chain!\n\nYou can use:\n• MetaMask\n• Coinbase Wallet\n• Trust Wallet\n• Brave Wallet\n• WalletConnect\n\nWould you like to install a wallet?';
        const shouldInstall = confirm(installMessage);
        if (shouldInstall) {
          window.open('https://metamask.io', '_blank');
        }
        throw new Error('No Web3 wallet detected. Please install a Web3 wallet.');
      }

      console.log('🔗 Connecting with universal Web3 provider...');
      
      // Request account access from ANY wallet
      const accounts = await ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length === 0) {
        throw new Error('No accounts found');
      }

      console.log('✅ Accounts detected:', accounts.length);

      // Create universal provider (works with any wallet)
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

      // Detect which wallet is being used
      let walletType = 'Unknown';
      if (ethereum.isMetaMask) walletType = 'MetaMask';
      else if (ethereum.isCoinbaseWallet) walletType = 'Coinbase';
      else if (ethereum.isBraveWallet) walletType = 'Brave';
      else if (ethereum.isRainbow) walletType = 'Rainbow';
      
      console.log('✅ Wallet connected via Push Chain:', { 
        address: userAddress, 
        chainId: network.chainId,
        walletType: walletType
      });

      // Check if on correct network
      if (Number(network.chainId) !== 42101) {
        console.warn('⚠️ Not on Push Chain. Current chain:', network.chainId);
      }
    } catch (err: any) {
      console.error('❌ Wallet connection failed:', err);
      setError(err.message || 'Failed to connect wallet');
      throw err;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  // Disconnect wallet
  const disconnectWallet = useCallback(async () => {
    setProvider(null);
    setSigner(null);
    setAddress(null);
    setBalance(null);
    setChainId(null);
    setError(null);
    console.log('🔌 Wallet disconnected');
  }, []);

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
  return (
    <PushWalletProviderInner>
      {children}
    </PushWalletProviderInner>
  );
};

export default PushWalletProvider;


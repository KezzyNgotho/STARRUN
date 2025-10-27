import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESSES, PUSH_CHAIN_CONFIG } from '../config/contracts';

interface UniversalWalletContextType {
  // State
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  address: string | null;
  balance: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  chainId: number | null;
  walletType: 'metamask' | 'coinbase' | 'walletconnect' | null;
  
  // Actions
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchToPushChain: () => Promise<void>;
  refreshBalance: () => Promise<void>;
}

const UniversalWalletContext = createContext<UniversalWalletContextType | undefined>(undefined);

export const useUniversalWallet = () => {
  const context = useContext(UniversalWalletContext);
  if (context === undefined) {
    throw new Error('useUniversalWallet must be used within a UniversalWalletProvider');
  }
  return context;
};

interface UniversalWalletProviderProps {
  children: ReactNode;
}

export const UniversalWalletProvider: React.FC<UniversalWalletProviderProps> = ({ children }) => {
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [walletType, setWalletType] = useState<'metamask' | 'coinbase' | 'walletconnect' | null>(null);

  const isConnected = !!address && !!provider && !!signer;

  // Detect wallet type
  const detectWalletType = useCallback(() => {
    const { ethereum } = window as any;
    if (!ethereum) return null;

    if (ethereum.isMetaMask) return 'metamask';
    if (ethereum.isCoinbaseWallet) return 'coinbase';
    // Add other wallet detections as needed
    return null;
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
    } catch (error: any) {
      if (error.code !== 4902) {
        throw error;
      }
    }
  }, []);

  // Connect wallet
  const connectWallet = useCallback(async () => {
    setIsConnecting(true);
    setError(null);

    try {
      const { ethereum } = window as any;
      if (!ethereum) {
        throw new Error('Please install a Web3 wallet (MetaMask, Coinbase Wallet, etc.)');
      }

      // Detect wallet type
      const detectedType = detectWalletType();
      setWalletType(detectedType);

      // Request account access
      const accounts = await ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length === 0) {
        throw new Error('No accounts found');
      }

      const provider = new ethers.BrowserProvider(ethereum);
      const signer = await provider.getSigner();
      const network = await provider.getNetwork();
      const userAddress = await signer.getAddress();
      const userBalance = await provider.getBalance(userAddress);

      setProvider(provider);
      setSigner(signer);
      setAddress(userAddress);
      setChainId(Number(network.chainId));
      setBalance(ethers.formatEther(userBalance));

      console.log('✅ Universal wallet connected:', { 
        address: userAddress, 
        chainId: network.chainId,
        walletType: detectedType 
      });

      // If not on Push Chain, prompt to switch
      if (Number(network.chainId) !== 42101) {
        const shouldSwitch = confirm(
          'Please switch to Push Chain Donut Testnet (Chain ID: 42101) to use StarRun.\n\nWould you like to switch now?'
        );
        if (shouldSwitch) {
          await switchToPushChain();
          window.location.reload();
        }
      }
    } catch (err: any) {
      console.error('❌ Wallet connection failed:', err);
      setError(err.message || 'Failed to connect wallet');
      throw err;
    } finally {
      setIsConnecting(false);
    }
  }, [detectWalletType, switchToPushChain]);

  // Disconnect wallet
  const disconnectWallet = useCallback(() => {
    setProvider(null);
    setSigner(null);
    setAddress(null);
    setBalance(null);
    setChainId(null);
    setWalletType(null);
    setError(null);
    console.log('🔌 Wallet disconnected');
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

  // Listen for account/chain changes
  useEffect(() => {
    const { ethereum } = window as any;
    if (!ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnectWallet();
      } else if (accounts[0] !== address) {
        connectWallet();
      }
    };

    const handleChainChanged = () => {
      connectWallet();
    };

    ethereum.on('accountsChanged', handleAccountsChanged);
    ethereum.on('chainChanged', handleChainChanged);

    return () => {
      ethereum.removeListener('accountsChanged', handleAccountsChanged);
      ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, [address, connectWallet, disconnectWallet]);

  // Auto-connect on mount
  useEffect(() => {
    const tryAutoConnect = async () => {
      const { ethereum } = window as any;
      if (!ethereum) return;

      try {
        const accounts = await ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0 && !address) {
          await connectWallet();
        }
      } catch (err) {
        console.error('Auto-connect failed:', err);
      }
    };

    tryAutoConnect();
  }, [address, connectWallet]);

  const value: UniversalWalletContextType = {
    provider,
    signer,
    address,
    balance,
    isConnected,
    isConnecting,
    error,
    chainId,
    walletType,
    connectWallet,
    disconnectWallet,
    switchToPushChain,
    refreshBalance,
  };

  return (
    <UniversalWalletContext.Provider value={value}>
      {children}
    </UniversalWalletContext.Provider>
  );
};

export default UniversalWalletProvider;


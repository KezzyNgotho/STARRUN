import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { ethers } from 'ethers';

// Push Chain Donut Testnet deployed contracts
const PUSH_CHAIN_CONTRACTS = {
  StarRunToken: '0x461aDCB52C5ed6967Fa1c5B4379a4Bf4E70c2300',
  StarRunGame: '0xab8aF3bF6CA4E673601DFe1968A1eEA349CA8316',
};

// Network configuration
const NETWORK_CONFIG = {
  chainId: '0xa455', // 42101 in hex
  chainName: 'Push Chain Donut Testnet',
  nativeCurrency: {
    name: 'ETH',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: ['https://evm.rpc-testnet-donut-node1.push.org/'],
  blockExplorerUrls: ['https://evm-explorer-testnet.push.org/'],
};

interface MetaMaskContextType {
  // State
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  address: string | null;
  balance: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  networkChainId: number | null;
  
  // Actions
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchToPushChain: () => Promise<void>;
  refreshBalance: () => Promise<void>;
  getContract: (contractName: keyof typeof PUSH_CHAIN_CONTRACTS) => ethers.Contract | null;
  callContract: (
    contractName: keyof typeof PUSH_CHAIN_CONTRACTS,
    functionName: string,
    args: any[]
  ) => Promise<any>;
}

const MetaMaskContext = createContext<MetaMaskContextType | undefined>(undefined);

export const useMetaMask = () => {
  const context = useContext(MetaMaskContext);
  if (context === undefined) {
    throw new Error('useMetaMask must be used within a MetaMaskProvider');
  }
  return context;
};

interface MetaMaskProviderProps {
  children: ReactNode;
}

export const MetaMaskProvider: React.FC<MetaMaskProviderProps> = ({ children }) => {
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [networkChainId, setNetworkChainId] = useState<number | null>(null);

  const isConnected = !!address && !!provider && !!signer;

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window !== 'undefined' && typeof (window as any).ethereum !== 'undefined';
  };

  // Switch to Push Chain Donut Testnet
  const switchToPushChain = useCallback(async () => {
    if (!isMetaMaskInstalled()) {
      throw new Error('MetaMask is not installed');
    }

    try {
      await (window as any).ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [NETWORK_CONFIG],
      });
    } catch (error: any) {
      // If the network is already added, that's okay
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
      if (!isMetaMaskInstalled()) {
        throw new Error('Please install MetaMask to connect your wallet');
      }

      // Request account access
      const accounts = await (window as any).ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length === 0) {
        throw new Error('No accounts found');
      }

      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();

      setProvider(provider);
      setSigner(signer);
      setAddress(address);
      setNetworkChainId(Number(network.chainId));

      // Get balance
      const balance = await provider.getBalance(address);
      setBalance(ethers.formatEther(balance));

      console.log('✅ MetaMask connected:', { address, chainId: network.chainId });
    } catch (err: any) {
      console.error('❌ Wallet connection failed:', err);
      setError(err.message || 'Failed to connect wallet');
      throw err;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  // Disconnect wallet
  const disconnectWallet = useCallback(() => {
    setProvider(null);
    setSigner(null);
    setAddress(null);
    setBalance(null);
    setNetworkChainId(null);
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

  // Get contract instance
  const getContract = useCallback(
    (contractName: keyof typeof PUSH_CHAIN_CONTRACTS) => {
      if (!signer || !contractName) return null;

      const contractAddress = PUSH_CHAIN_CONTRACTS[contractName];
      if (!contractAddress) return null;

      // We'll need to import the ABI from the compiled artifacts
      // For now, return a basic contract instance
      return new ethers.Contract(contractAddress, [], signer);
    },
    [signer]
  );

  // Call contract function
  const callContract = useCallback(
    async (
      contractName: keyof typeof PUSH_CHAIN_CONTRACTS,
      functionName: string,
      args: any[]
    ) => {
      if (!signer) {
        throw new Error('Wallet not connected');
      }

      const contractAddress = PUSH_CHAIN_CONTRACTS[contractName];
      if (!contractAddress) {
        throw new Error(`Contract ${contractName} not found`);
      }

      // Load ABI from artifacts
      const artifactPath = `../artifacts/contracts/${contractName}.sol/${contractName}.json`;
      
      try {
        // Note: In production, you should import the ABI properly
        // For now, we'll need to dynamically load it
        const response = await fetch(artifactPath);
        const artifact = await response.json();
        
        const contract = new ethers.Contract(
          contractAddress,
          artifact.abi,
          signer
        );

        const tx = await contract[functionName](...args);
        console.log(`✅ ${functionName} transaction sent:`, tx.hash);
        
        const receipt = await tx.wait();
        console.log(`✅ ${functionName} transaction confirmed:`, receipt);
        
        return { tx, receipt };
      } catch (err: any) {
        console.error(`❌ ${functionName} failed:`, err);
        throw err;
      }
    },
    [signer]
  );

  // Listen for account changes
  useEffect(() => {
    if (!isMetaMaskInstalled()) return;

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

    (window as any).ethereum.on('accountsChanged', handleAccountsChanged);
    (window as any).ethereum.on('chainChanged', handleChainChanged);

    return () => {
      (window as any).ethereum.removeListener('accountsChanged', handleAccountsChanged);
      (window as any).ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, [address, connectWallet, disconnectWallet]);

  // Auto-connect on mount if previously connected
  useEffect(() => {
    const tryAutoConnect = async () => {
      if (!isMetaMaskInstalled()) return;

      try {
        const accounts = await (window as any).ethereum.request({
          method: 'eth_accounts',
        });

        if (accounts.length > 0 && !address) {
          await connectWallet();
        }
      } catch (err) {
        console.error('Auto-connect failed:', err);
      }
    };

    tryAutoConnect();
  }, [address, connectWallet]);

  const value: MetaMaskContextType = {
    // State
    provider,
    signer,
    address,
    balance,
    isConnected,
    isConnecting,
    error,
    networkChainId,

    // Actions
    connectWallet,
    disconnectWallet,
    switchToPushChain,
    refreshBalance,
    getContract,
    callContract,
  };

  return (
    <MetaMaskContext.Provider value={value}>
      {children}
    </MetaMaskContext.Provider>
  );
};

export default MetaMaskProvider;


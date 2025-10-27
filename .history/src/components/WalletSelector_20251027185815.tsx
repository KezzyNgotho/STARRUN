import React, { useState } from 'react';
import { Wallet, X, Zap } from 'lucide-react';
import { NeonButton } from './ui/neon-button';

interface WalletSelectorProps {
  onSelectWallet: (walletType: string) => void;
  onClose: () => void;
}

export const WalletSelector: React.FC<WalletSelectorProps> = ({ onSelectWallet, onClose }) => {
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  
  console.log('🎨 WalletSelector rendering...');
  console.log('🎨 Modal should be visible now');

  const wallets = [
    {
      name: 'MetaMask',
      id: 'metamask',
      icon: '🦊',
      description: 'Popular Web3 wallet',
      installed: !!(window as any).ethereum?.isMetaMask,
      link: 'https://metamask.io/'
    },
    {
      name: 'Coinbase Wallet',
      id: 'coinbase',
      icon: '🔷',
      description: 'Easy wallet by Coinbase',
      installed: !!(window as any).ethereum?.isCoinbaseWallet,
      link: 'https://www.coinbase.com/wallet'
    },
    {
      name: 'Trust Wallet',
      id: 'trust',
      icon: '💙',
      description: 'Mobile-friendly wallet',
      installed: false, // Trust uses different API
      link: 'https://trustwallet.com/'
    },
    {
      name: 'Brave Wallet',
      id: 'brave',
      icon: '🦁',
      description: 'Built-in browser wallet',
      installed: !!(window as any).ethereum?.isBraveWallet,
      link: 'https://brave.com/wallet/'
    },
    {
      name: 'Rainbow Wallet',
      id: 'rainbow',
      icon: '🌈',
      description: 'Beautiful Web3 wallet',
      installed: !!(window as any).ethereum?.isRainbow,
      link: 'https://rainbow.me/'
    },
    {
      name: 'WalletConnect',
      id: 'walletconnect',
      icon: '🔗',
      description: 'Connect any wallet',
      installed: true, // Works with any wallet
      link: 'https://walletconnect.com/'
    }
  ];

  const handleWalletClick = (wallet: typeof wallets[0]) => {
    console.log('🎯 Wallet clicked:', wallet.name, wallet.id);
    console.log('🎯 Wallet installed:', wallet.installed);
    
    // For WalletConnect - always available
    if (wallet.id === 'walletconnect') {
      console.log('🔗 Using WalletConnect (universal connector)');
      setSelectedWallet(wallet.id);
      onSelectWallet(wallet.id);
      return;
    }
    
    if (!wallet.installed) {
      // Open wallet installation page
      console.log('📥 Opening install page for:', wallet.name);
      const shouldInstall = confirm(`Please install ${wallet.name} first!\n\nWould you like to open the installation page?`);
      if (shouldInstall) {
        window.open(wallet.link, '_blank');
      }
      return;
    }
    
    setSelectedWallet(wallet.id);
    
    // Check if ANY ethereum provider exists (universal check)
    const { ethereum } = window as any;
    
    if (!ethereum) {
      alert(`Please install a Web3 wallet first!\n\nWould you like to install MetaMask?`);
      window.open('https://metamask.io', '_blank');
      return;
    }
    
    console.log('✅ Calling onSelectWallet with:', wallet.id);
    onSelectWallet(wallet.id);
  };
  
  // Check if any wallet is installed
  const hasInstalledWallet = wallets.some(w => w.installed || w.id === 'walletconnect');

  console.log('🎨 WalletSelector rendering modal');
  
  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      onClick={(e) => {
        // Close if clicking the backdrop
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-6 relative"
        style={{
          background: 'linear-gradient(to bottom right, #111827, #1f2937, #111827)',
          borderRadius: '1rem',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
          maxWidth: '28rem',
          width: '100%',
          padding: '1.5rem',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Connect Wallet</h2>
          <p className="text-gray-400">Choose your preferred wallet to connect</p>
        </div>

        {/* Wallet Options */}
        <div className="space-y-3 mb-6">
          {wallets.map((wallet) => (
            <button
              type="button"
              key={wallet.id}
              onClick={() => handleWalletClick(wallet)}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                selectedWallet === wallet.id
                  ? 'border-blue-500 bg-blue-500/10'
                  : wallet.installed
                  ? 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                  : 'border-gray-800 bg-gray-900/50 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{wallet.icon}</span>
                  <div className="text-left">
                    <div className="text-white font-semibold">{wallet.name}</div>
                    <div className="text-sm text-gray-400">{wallet.description}</div>
                  </div>
                </div>
                {!wallet.installed && wallet.id !== 'walletconnect' && (
                  <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">
                    Install
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Info */}
        {!hasInstalledWallet && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 flex-shrink-0 mt-0.5 text-yellow-400">⚠️</div>
              <div className="text-sm text-gray-300">
                <p className="font-semibold text-yellow-400 mb-1">No Wallet Installed</p>
                <p>Please install a Web3 wallet to get started. We recommend MetaMask for the best experience.</p>
              </div>
            </div>
          </div>
        )}
        
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-gray-300">
              <p className="font-semibold text-blue-400 mb-1">Universal Wallet Support</p>
              <p>Connect with any Web3 wallet from any chain. Your data is stored securely on Push Chain.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletSelector;


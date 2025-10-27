// Bridge between game.js and MetaMask wallet
// This file provides compatibility for existing game code with MetaMask

window.addEventListener('DOMContentLoaded', function() {
  console.log('✅ Push Chain wallet bridge initialized');
  
  // Provide wallet status for game.js
  window.getWalletStatus = function() {
    // Try to get status from Push wallet context
    if (window.pushWallet || window.metaMaskWallet) {
      const wallet = window.pushWallet || window.metaMaskWallet;
      return {
        connected: wallet.isConnected || false,
        address: wallet.address || null,
        balance: wallet.balance || '0.0',
        chainId: wallet.chainId || wallet.networkChainId || null
      };
    }
    
    // Default fallback
    return {
      connected: false,
      address: null,
      balance: null,
      chainId: null
    };
  };

  // Contract addresses
  const CONTRACTS = {
    StarRunToken: '0x461aDCB52C5ed6967Fa1c5B4379a4Bf4E70c2300',
    StarRunGame: '0xab8aF3bF6CA4E673601DFe1968A1eEA349CA8316',
  };

  // Provide contract call functions for game.js (now using MetaMask)
  window.callStacksFinalize = async function(fnArgs) {
    console.log('🎮 callStacksFinalize called - submitting score to MetaMask');
    
    // Check if wallet is connected
    const walletStatus = window.getWalletStatus();
    if (!walletStatus.connected) {
      console.error('❌ Wallet not connected for submitGameScore');
      alert('Please connect your MetaMask wallet first!');
      return Promise.reject(new Error('Wallet not connected'));
    }
    
    try {
      // Get score from game
      let score = 0;
      if (fnArgs && fnArgs.length > 0) {
        score = typeof fnArgs[0] === 'object' ? fnArgs[0]?.value || fnArgs[0] : fnArgs[0];
      }
      
      if (score === 0 && typeof window.score !== 'undefined') {
        score = window.score || 0;
      }
      
      // Ensure we have a numeric score
      score = parseInt(score) || 0;
      
      console.log('🎮 Submitting score to Push Chain via Push wallet:', score);
      
      // Use Push wallet to call contract
      const wallet = window.pushWallet || window.metaMaskWallet;
      if (wallet && wallet.callContract) {
        const result = await wallet.callContract('StarRunGame', 'submitGameScore', [score]);
        console.log('✅ Score submitted successfully:', result);
        
        alert(`Score submitted successfully.\n\nScore: ${score} points\nYour progress has been saved on Push Chain.`);
        return result;
      } else {
        throw new Error('Push wallet contract functions not available');
      }
    } catch (error) {
      console.error('❌ Failed to submit score:', error);
      alert(`❌ Failed to submit score: ${error.message}`);
      throw error;
    }
  };

  window.callStacksClaim = async function(fnArgs) {
    console.log('🏆 callStacksClaim called - claiming reward via MetaMask');
    
    // Check if wallet is connected
    const walletStatus = window.getWalletStatus();
    if (!walletStatus.connected) {
      console.error('❌ Wallet not connected for claimQuestReward');
      alert('Please connect your MetaMask wallet first!');
      return Promise.reject(new Error('Wallet not connected'));
    }
    
    try {
      // Extract quest ID
      let questId = 1; // Default to quest ID 1
      if (fnArgs && fnArgs.length > 0) {
        questId = typeof fnArgs[0] === 'object' ? fnArgs[0]?.value || fnArgs[0] : fnArgs[0];
      }
      
      console.log('🏆 Claiming quest reward:', questId);
      
      // Use Push wallet to call contract
      const wallet = window.pushWallet || window.metaMaskWallet;
      if (wallet && wallet.callContract) {
        const result = await wallet.callContract('StarRunGame', 'claimQuestReward', [questId]);
        console.log('✅ Reward claimed successfully:', result);
        
        alert(`Quest reward claimed successfully.\n\nQuest ID: ${questId}\nReward tokens minted on Push Chain.`);
        return result;
      } else {
        throw new Error('Push wallet contract functions not available');
      }
    } catch (error) {
      console.error('❌ Failed to claim reward:', error);
      alert(`❌ Failed to claim reward: ${error.message}`);
      throw error;
    }
  };

  window.callStacksBuyLife = async function(fnArgs) {
    console.log('💊 callStacksBuyLife called - buying lifeline via MetaMask');
    
    // Check if wallet is connected
    const walletStatus = window.getWalletStatus();
    if (!walletStatus.connected) {
      console.error('❌ Wallet not connected for buyLifeline');
      alert('Please connect your MetaMask wallet first!');
      return Promise.reject(new Error('Wallet not connected'));
    }
    
    try {
      console.log('💊 Purchasing lifeline on Push Chain');
      
      // Use Push wallet to call contract
      const wallet = window.pushWallet || window.metaMaskWallet;
      if (wallet && wallet.callContract) {
        const result = await wallet.callContract('StarRunGame', 'buyLifeline', []);
        console.log('✅ Lifeline purchased successfully:', result);
        
        alert(`Lifeline purchased successfully.\n\nExtra life added to your game.\nCost: 10 STAR tokens`);
        return result;
      } else {
        throw new Error('Push wallet contract functions not available');
      }
    } catch (error) {
      console.error('❌ Failed to buy lifeline:', error);
      alert(`❌ Failed to buy lifeline: ${error.message}`);
      throw error;
    }
  };

  // Provide connect wallet function for game UI
  window.connectWallet = async function() {
    console.log('🔌 connectWallet called');
    
    if (window.metaMaskWallet && window.metaMaskWallet.connectWallet) {
      try {
        await window.metaMaskWallet.connectWallet();
        console.log('✅ Wallet connected successfully');
      } catch (error) {
        console.error('❌ Failed to connect wallet:', error);
        throw error;
      }
    } else {
      alert('Please connect your MetaMask wallet using the "Connect Wallet" button!');
    }
  };

  // Provide disconnect wallet function
  window.disconnectWallet = function() {
    console.log('🔌 disconnectWallet called');
    
    if (window.metaMaskWallet && window.metaMaskWallet.disconnectWallet) {
      window.metaMaskWallet.disconnectWallet();
      console.log('✅ Wallet disconnected');
    }
  };

  // Wait for MetaMask context to be available
  const waitForMetaMask = setInterval(() => {
    if (window.metaMaskWallet) {
      console.log('✅ MetaMask wallet context detected');
      clearInterval(waitForMetaMask);
    }
  }, 100);

  // Clear interval after 10 seconds
  setTimeout(() => {
    clearInterval(waitForMetaMask);
    if (!window.metaMaskWallet) {
      console.warn('⚠️ MetaMask wallet context not found after 10 seconds');
    }
  }, 10000);
});

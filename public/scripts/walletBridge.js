// Bridge between game.js and Push UI Kit wallet
// This file provides compatibility for existing game code with Push wallet

window.addEventListener('DOMContentLoaded', function() {
  console.log('✅ Push Chain wallet bridge initialized');
  
  // Provide wallet status for game.js
  window.getWalletStatus = function() {
    // Try to get status from Push UI Kit wallet
    const account = window.pushWallet || window.metaMaskWallet;
    
    if (account && account.address) {
      return {
        connected: true,
        address: account.address,
        balance: account.balance || '0.0',
        chainId: account.chainId || null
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
      alert('Please connect your wallet first using the "Connect Wallet" button!');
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
      alert('Please connect your wallet first using the "Connect Wallet" button!');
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
      alert('Please connect your wallet first using the "Connect Wallet" button!');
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
    console.log('🔌 connectWallet called - triggering Push UI Kit button');
    
    // Check if already connected
    if (window.isWalletConnected) {
      console.log('✅ Already connected');
      return;
    }
    
    // Try to find and click the Push UI Kit account button
    const walletArea = document.getElementById('walletArea');
    if (walletArea) {
      // Look for the Push UI Kit button - try different selectors
      let button = walletArea.querySelector('button');
      if (!button) {
        // Try finding any clickable element
        button = walletArea.querySelector('[role="button"]');
      }
      if (!button && walletArea.children.length > 0) {
        // Fallback to first child
        button = walletArea.children[0];
      }
      
      if (button) {
        console.log('✅ Found button in walletArea, clicking it');
        button.click();
        return;
      }
    }
    
    // If button not found, show helpful message
    alert('Please use the "Connect Wallet" button (top right corner) to connect your wallet!');
  };

  // Provide disconnect wallet function
  window.disconnectWallet = function() {
    console.log('🔌 disconnectWallet called');
    // Disconnect handled by Push UI Kit
  };

  // Wait for Push UI Kit wallet to be available
  const waitForWallet = setInterval(() => {
    if (window.pushWallet || window.metaMaskWallet) {
      console.log('✅ Push UI Kit wallet detected');
      clearInterval(waitForWallet);
    }
  }, 100);

  // Clear interval after 10 seconds
  setTimeout(() => {
    clearInterval(waitForWallet);
    if (!window.pushWallet && !window.metaMaskWallet) {
      console.warn('⚠️ Push wallet not found after 10 seconds');
    }
  }, 10000);
});

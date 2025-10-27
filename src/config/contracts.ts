import { ethers } from 'ethers';

// Push Chain Donut Testnet deployed contracts
export const CONTRACT_ADDRESSES = {
  StarRunToken: '0x461aDCB52C5ed6967Fa1c5B4379a4Bf4E70c2300',
  StarRunGame: '0xab8aF3bF6CA4E673601DFe1968A1eEA349CA8316',
} as const;

// Network configuration for Push Chain Donut Testnet
export const PUSH_CHAIN_CONFIG = {
  chainId: '0xa455', // 42101
  chainName: 'Push Chain Donut Testnet',
  nativeCurrency: {
    name: 'PUSH',
    symbol: 'PUSH',
    decimals: 18,
  },
  rpcUrls: ['https://evm.rpc-testnet-donut-node1.push.org/'],
  blockExplorerUrls: ['https://evm-explorer-testnet.push.org/'],
};

// Contract ABIs - Simplified interfaces
export const STAR_RUN_TOKEN_ABI = [
  'function transfer(address to, uint256 amount) public returns (bool)',
  'function balanceOf(address account) public view returns (uint256)',
  'function mint(address to, uint256 amount) public returns (bool)',
  'function getBalance(address owner) public view returns (uint256)',
  'function getTotalSupply() public view returns (uint256)',
  'function getTokenInfo() public view returns (string, string, uint8, uint256)',
  'function approve(address spender, uint256 amount) public returns (bool)',
  'function allowance(address owner, address spender) public view returns (uint256)',
  'function transferFrom(address from, address to, uint256 amount) public returns (bool)',
  'event Transfer(address indexed from, address indexed to, uint256 value)',
  'event Approval(address indexed owner, address indexed spender, uint256 value)',
];

export const STAR_RUN_GAME_ABI = [
  'function submitGameScore(uint256 score) public returns (bool)',
  'function claimQuestReward(uint256 questId) public returns (bool)',
  'function buyLifeline() public returns (bool)',
  'function getUserStats(address user) public view returns (tuple(uint256,uint256,uint256,uint256,uint256,uint256))',
  'function getQuest(uint256 questId) public view returns (tuple(string,string,uint8,uint256,uint256,bool))',
  'function getQuestProgress(uint256 questId, address user) public view returns (tuple(uint256,bool,bool))',
  'function getTotalQuests() public view returns (uint256)',
  'function initializeDefaultQuests() public returns (bool)',
  'event ScoreSubmitted(address indexed user, uint256 score, uint256 tokensEarned)',
  'event QuestCompleted(address indexed user, uint256 questId)',
  'event QuestClaimed(address indexed user, uint256 questId, uint256 reward)',
];

// Helper function to get contract instance
export const getContract = (
  signer: ethers.ContractRunner,
  address: string,
  abi: string[]
): ethers.Contract => {
  return new ethers.Contract(address, abi, signer);
};

// Helper function to check if MetaMask is installed
export const isMetaMaskInstalled = (): boolean => {
  return typeof window !== 'undefined' && typeof (window as any).ethereum !== 'undefined';
};


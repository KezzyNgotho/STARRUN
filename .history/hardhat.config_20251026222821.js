require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    hardhat: {
      chainId: 1337
    },
    pushChain: {
      url: process.env.PUSH_CHAIN_RPC || "https://rpc.pushchain.io",
      chainId: parseInt(process.env.PUSH_CHAIN_ID || "1000"),
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : []
    },
    pushChainTestnet: {
      url: process.env.PUSH_CHAIN_TESTNET_RPC || "https://rpc.testnet.pushchain.io",
      chainId: parseInt(process.env.PUSH_CHAIN_TESTNET_ID || "1001"),
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : []
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};


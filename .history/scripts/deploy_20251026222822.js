const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString());

  // Deploy StarRunToken
  const StarRunToken = await hre.ethers.getContractFactory("StarRunToken");
  const starRunToken = await StarRunToken.deploy();
  await starRunToken.waitForDeployment();
  const tokenAddress = await starRunToken.getAddress();
  
  console.log("StarRunToken deployed to:", tokenAddress);

  // Deploy StarRunGame
  const StarRunGame = await hre.ethers.getContractFactory("StarRunGame");
  const starRunGame = await StarRunGame.deploy(tokenAddress);
  await starRunGame.waitForDeployment();
  const gameAddress = await starRunGame.getAddress();
  
  console.log("StarRunGame deployed to:", gameAddress);

  // Set game contract in token contract
  console.log("Setting game contract in token...");
  const setGameTx = await starRunToken.setGameContract(gameAddress);
  await setGameTx.wait();
  console.log("Game contract set in token");

  // Initialize default quests
  console.log("Initializing default quests...");
  const initQuestsTx = await starRunGame.initializeDefaultQuests();
  await initQuestsTx.wait();
  console.log("Default quests initialized");

  console.log("\n=== Deployment Complete ===");
  console.log("Token Address:", tokenAddress);
  console.log("Game Address:", gameAddress);
  console.log("Network:", hre.network.name);
  
  // Save deployment info
  const deploymentInfo = {
    network: hre.network.name,
    tokenAddress: tokenAddress,
    gameAddress: gameAddress,
    deployer: deployer.address
  };
  
  console.log("\nDeployment info:", JSON.stringify(deploymentInfo, null, 2));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });


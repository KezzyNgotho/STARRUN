// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./StarRunToken.sol";

/**
 * @title StarRunGame
 * @dev Main game contract with quest functionality
 */
contract StarRunGame {
    address public constant CONTRACT_OWNER = 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0; // Deployer
    
    // Error codes
    error NotAuthorized();
    error InsufficientBalance();
    error InvalidScore();
    error QuestNotFound();
    error QuestAlreadyCompleted();
    error InsufficientTokens();
    
    // Quest types
    uint8 public constant QUEST_TYPE_SCORE = 1;
    uint8 public constant QUEST_TYPE_DAILY = 2;
    uint8 public constant QUEST_TYPE_SPECIAL = 3;
    
    StarRunToken private _tokenContract;
    uint256 private _questCounter;
    uint256 private _lifelineCost = 10;
    
    struct Quest {
        string title;
        string description;
        uint8 questType;
        uint256 rewardAmount;
        uint256 targetScore;
        bool active;
    }
    
    struct QuestProgress {
        uint256 progress;
        bool completed;
        bool claimed;
    }
    
    struct UserStats {
        uint256 totalGamesPlayed;
        uint256 totalScore;
        uint256 highScore;
        uint256 tokensEarned;
        uint256 level;
        uint256 lifelinesPurchased;
    }
    
    mapping(uint256 => Quest) private _quests;
    mapping(address => mapping(uint256 => QuestProgress)) private _userQuestProgress;
    mapping(address => UserStats) private _userStats;
    
    event ScoreSubmitted(address indexed user, uint256 score, uint256 tokensEarned);
    event QuestCompleted(address indexed user, uint256 questId);
    event QuestClaimed(address indexed user, uint256 questId, uint256 reward);
    
    /**
     * @dev Constructor
     */
    constructor(address tokenContract) {
        _tokenContract = StarRunToken(tokenContract);
    }
    
    /**
     * @dev Submit game score and earn tokens
     */
    function submitGameScore(uint256 score) external returns (bool) {
        if (score == 0) revert InvalidScore();
        
        UserStats memory userStat = _userStats[msg.sender];
        
        // Update user statistics
        _userStats[msg.sender] = UserStats({
            totalGamesPlayed: userStat.totalGamesPlayed + 1,
            totalScore: userStat.totalScore + score,
            highScore: score > userStat.highScore ? score : userStat.highScore,
            tokensEarned: userStat.tokensEarned + calculateTokensForScore(score),
            level: calculateLevel(userStat.totalScore + score),
            lifelinesPurchased: userStat.lifelinesPurchased
        });
        
        // Check and complete quests
        checkAndCompleteQuests(msg.sender, score);
        
        // Mint tokens for score
        uint256 tokensEarned = calculateTokensForScore(score);
        if (tokensEarned > 0) {
            _tokenContract.mint(msg.sender, tokensEarned);
        }
        
        emit ScoreSubmitted(msg.sender, score, tokensEarned);
        
        return true;
    }
    
    /**
     * @dev Claim quest reward
     */
    function claimQuestReward(uint256 questId) external returns (bool) {
        Quest memory quest = _quests[questId];
        QuestProgress memory progress = _userQuestProgress[msg.sender][questId];
        
        if (!progress.completed) revert QuestNotFound();
        if (progress.claimed) revert QuestAlreadyCompleted();
        
        // Mark as claimed
        _userQuestProgress[msg.sender][questId].claimed = true;
        
        // Mint reward tokens
        if (quest.rewardAmount > 0) {
            _tokenContract.mint(msg.sender, quest.rewardAmount);
        }
        
        emit QuestClaimed(msg.sender, questId, quest.rewardAmount);
        
        return true;
    }
    
    /**
     * @dev Buy lifeline (extra life in game)
     */
    function buyLifeline() external returns (bool) {
        UserStats memory userStat = _userStats[msg.sender];
        
        // Update user statistics
        _userStats[msg.sender].lifelinesPurchased = userStat.lifelinesPurchased + 1;
        
        return true;
    }
    
    /**
     * @dev Check and complete quests based on score
     */
    function checkAndCompleteQuests(address user, uint256 score) internal {
        uint256 questId = 1;
        Quest memory quest = _quests[questId];
        
        if (quest.active && 
            !_userQuestProgress[user][questId].completed &&
            score >= quest.targetScore) {
            // Complete the quest
            _userQuestProgress[user][questId] = QuestProgress({
                progress: score,
                completed: true,
                claimed: false
            });
            
            emit QuestCompleted(user, questId);
        }
    }
    
    /**
     * @dev Calculate tokens earned for score
     */
    function calculateTokensForScore(uint256 score) internal pure returns (uint256) {
        // Base reward: 1 token per 100 points
        return score / 100;
    }
    
    /**
     * @dev Calculate user level based on total score
     */
    function calculateLevel(uint256 totalScore) internal pure returns (uint256) {
        // Level up every 1000 points
        return (totalScore / 1000) + 1;
    }
    
    /**
     * @dev Get quest details
     */
    function getQuest(uint256 questId) external view returns (Quest memory) {
        return _quests[questId];
    }
    
    /**
     * @dev Get user quest progress
     */
    function getQuestProgress(uint256 questId, address user) external view returns (QuestProgress memory) {
        return _userQuestProgress[user][questId];
    }
    
    /**
     * @dev Get user statistics
     */
    function getUserStats(address user) external view returns (UserStats memory) {
        return _userStats[user];
    }
    
    /**
     * @dev Get total quests
     */
    function getTotalQuests() external view returns (uint256) {
        return _questCounter;
    }
    
    /**
     * @dev Create a new quest (admin only)
     */
    function createQuest(
        string memory title,
        string memory description,
        uint8 questType,
        uint256 rewardAmount,
        uint256 targetScore
    ) external returns (bool) {
        if (msg.sender != CONTRACT_OWNER) revert NotAuthorized();
        if (rewardAmount == 0) revert InvalidScore();
        if (targetScore == 0) revert InvalidScore();
        
        uint256 questId = ++_questCounter;
        
        _quests[questId] = Quest({
            title: title,
            description: description,
            questType: questType,
            rewardAmount: rewardAmount,
            targetScore: targetScore,
            active: true
        });
        
        return true;
    }
    
    /**
     * @dev Set lifeline cost (admin only)
     */
    function setLifelineCost(uint256 cost) external returns (bool) {
        if (msg.sender != CONTRACT_OWNER) revert NotAuthorized();
        _lifelineCost = cost;
        return true;
    }
    
    /**
     * @dev Initialize default quests (admin only)
     */
    function initializeDefaultQuests() external returns (bool) {
        if (msg.sender != CONTRACT_OWNER) revert NotAuthorized();
        
        // Create first quest: Score 100 points
        uint256 questId = ++_questCounter;
        _quests[questId] = Quest({
            title: "First Score",
            description: "Score your first 100 points in the game",
            questType: QUEST_TYPE_SCORE,
            rewardAmount: 50, // Reward 50 tokens
            targetScore: 100, // Target score 100
            active: true
        });
        
        return true;
    }
}


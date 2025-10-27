// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title StarRunToken
 * @dev ERC-20 like token contract for StarRun game
 */
contract StarRunToken {
    string public constant TOKEN_SYMBOL = "STAR";
    string public constant TOKEN_NAME = "StarRun Token";
    uint8 public constant DECIMALS = 6;
    uint256 public constant INITIAL_SUPPLY = 1000000000000; // 1M tokens with 6 decimals
    
    address public constant CONTRACT_OWNER = 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0; // Deployer
    
    // Error codes
    error NotAuthorized();
    error InsufficientBalance();
    error InsufficientAllowance();
    error InvalidRecipient();
    
    uint256 private _totalSupply;
    address private _gameContract;
    
    mapping(address => uint256) private _balances;
    mapping(address => mapping(address => uint256)) private _allowances;
    
    constructor() {
        _totalSupply = INITIAL_SUPPLY;
        _balances[msg.sender] = INITIAL_SUPPLY;
    }
    
    /**
     * @dev Transfer tokens to recipient
     */
    function transfer(address recipient, uint256 amount) external returns (bool) {
        _transfer(msg.sender, recipient, amount);
        return true;
    }
    
    /**
     * @dev Transfer tokens from sender to recipient using allowance
     */
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool) {
        uint256 currentAllowance = _allowances[sender][msg.sender];
        if (currentAllowance < amount) revert InsufficientAllowance();
        
        _transfer(sender, recipient, amount);
        _allowances[sender][msg.sender] = currentAllowance - amount;
        
        return true;
    }
    
    /**
     * @dev Approve spender to transfer tokens on behalf of owner
     */
    function approve(address spender, uint256 amount) external returns (bool) {
        _allowances[msg.sender][spender] = amount;
        return true;
    }
    
    /**
     * @dev Mint new tokens (only by game contract)
     */
    function mint(address recipient, uint256 amount) external returns (bool) {
        if (_gameContract == address(0)) revert NotAuthorized();
        if (msg.sender != _gameContract) revert NotAuthorized();
        if (amount == 0) revert InvalidRecipient();
        
        _totalSupply += amount;
        _balances[recipient] += amount;
        
        return true;
    }
    
    /**
     * @dev Internal transfer function
     */
    function _transfer(address sender, address recipient, uint256 amount) internal {
        if (_balances[sender] < amount) revert InsufficientBalance();
        
        _balances[sender] -= amount;
        _balances[recipient] += amount;
    }
    
    /**
     * @dev Get balance of owner
     */
    function getBalance(address owner) external view returns (uint256) {
        return _balances[owner];
    }
    
    /**
     * @dev Get allowance of spender for owner
     */
    function getAllowance(address owner, address spender) external view returns (uint256) {
        return _allowances[owner][spender];
    }
    
    /**
     * @dev Get total supply
     */
    function getTotalSupply() external view returns (uint256) {
        return _totalSupply;
    }
    
    /**
     * @dev Get token info
     */
    function getTokenInfo() external view returns (string memory name, string memory symbol, uint8 decimals, uint256 totalSupply) {
        return (TOKEN_NAME, TOKEN_SYMBOL, DECIMALS, _totalSupply);
    }
    
    /**
     * @dev Set game contract address (only owner)
     */
    function setGameContract(address contractAddr) external returns (bool) {
        if (msg.sender != CONTRACT_OWNER) revert NotAuthorized();
        _gameContract = contractAddr;
        return true;
    }
    
    /**
     * @dev Get game contract address
     */
    function getGameContract() external view returns (address) {
        return _gameContract;
    }
    
    // Standard ERC20 functions for compatibility
    function balanceOf(address account) external view returns (uint256) {
        return _balances[account];
    }
    
    function totalSupply() external view returns (uint256) {
        return _totalSupply;
    }
    
    function allowance(address owner, address spender) external view returns (uint256) {
        return _allowances[owner][spender];
    }
}


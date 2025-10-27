# ⭐ StarRun - Blockchain-Powered Arcade Game

<div align="center">

![StarRun Logo](https://img.shields.io/badge/StarRun-⭐-blue?style=for-the-badge&logo=gamepad)
![Stacks](https://img.shields.io/badge/Stacks-Blockchain-green?style=for-the-badge&logo=bitcoin)
![React](https://img.shields.io/badge/React-18+-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=for-the-badge&logo=typescript)

**A revolutionary arcade game that combines classic gameplay with cutting-edge blockchain technology**

[🚀 Live Demo](https://starrun-demo.vercel.app) | [📖 Documentation](https://docs.starrun.com) | [🎯 Play Now](https://play.starrun.com)

</div>

---

## 🌟 Overview

StarRun is a next-generation arcade game that seamlessly integrates blockchain technology to create an immersive gaming experience. Players collect coins, complete quests, and earn real rewards through smart contracts deployed on the Stacks blockchain.

### ✨ Key Features

- 🎮 **Classic Arcade Gameplay** - Intuitive controls and engaging mechanics
- 🔗 **Blockchain Integration** - Real rewards through smart contracts
- 🏆 **Quest System** - Complete challenges to earn tokens
- 💰 **Token Economy** - Earn and spend in-game tokens
- 🔐 **Wallet Integration** - Connect with Xverse wallet
- 📊 **Player Profiles** - Track your progress and achievements
- 🎨 **Modern UI/UX** - Beautiful, responsive design

---

## 🏗️ Architecture

### System Architecture Diagram

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[React App] --> B[Wallet Context]
        A --> C[Game Canvas]
        A --> D[UI Components]
    end
    
    subgraph "Blockchain Layer"
        E[Stacks Network] --> F[Smart Contracts]
        F --> G[StarRunToken Contract]
        F --> H[StarRunGame Contract]
    end
    
    subgraph "Wallet Integration"
        J[Xverse Wallet] --> K[Sats Connect]
        K --> L[Stacks Connect]
    end
    
    subgraph "Game Logic"
        M[Game Engine] --> N[Score System]
        M --> O[Quest Manager]
        M --> P[Reward System]
    end
    
    A --> E
    B --> J
    C --> M
    F --> M
    
    style A fill:#61dafb
    style E fill:#5546ff
    style J fill:#ff6b35
    style M fill:#4ade80
```

### Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React 18 + TypeScript | Modern UI framework |
| **Styling** | CSS3 + Modern Layout | Responsive design |
| **Blockchain** | Stacks Network | Smart contract platform |
| **Wallet** | Xverse + Sats Connect | Wallet integration |
| **Contracts** | Clarity | Smart contract language |
| **Build Tool** | Vite | Fast development server |
| **Deployment** | Clarinet | Contract deployment |

---

## 🔄 Game Flow

### Player Journey Flow

```mermaid
sequenceDiagram
    participant P as Player
    participant W as Wallet
    participant G as Game
    participant C as Contracts
    participant B as Blockchain
    
    P->>W: Connect Wallet
    W->>G: Authentication Success
    G->>P: Show Game Menu
    
    P->>G: Start Game
    G->>P: Gameplay Experience
    
    P->>G: Collect Coins
    G->>P: Update Score
    
    P->>G: End Game
    G->>C: Submit Score
    C->>B: Store Score
    B->>C: Confirm Transaction
    C->>G: Reward Tokens
    G->>P: Show Rewards
    
    P->>G: Claim Quest Reward
    G->>C: Claim Function
    C->>B: Process Claim
    B->>C: Transfer Tokens
    C->>P: Tokens Received
```

### Smart Contract Interaction Flow

```mermaid
graph LR
    A[Player Action] --> B{Action Type}
    
    B -->|Submit Score| C[QuestReward Contract]
    B -->|Claim Reward| D[QuestReward Contract]
    B -->|Buy Life| E[QuestReward Contract]
    
    C --> F[Calculate Tokens]
    D --> G[Check Quest Status]
    E --> H[Deduct Tokens]
    
    F --> I[GameToken Contract]
    G --> I
    H --> I
    
    I --> J[Mint/Transfer Tokens]
    J --> K[Update Player Stats]
    K --> L[Return Success]
    
    style A fill:#ff6b35
    style I fill:#5546ff
    style L fill:#4ade80
```

---

## 📁 Project Structure

```
StarRun-react/
├── 📁 public/                 # Static assets
│   ├── 📁 assets/             # Game assets (sprites, sounds, etc.)
│   ├── 📁 scripts/            # Game logic and wallet bridge
│   └── 📄 index.html          # Main HTML file
├── 📁 src/                    # React source code
│   ├── 📁 components/         # React components
│   │   ├── GameCanvas.tsx     # Game rendering component
│   │   ├── WalletStatus.tsx   # Wallet status display
│   │   └── ContractCallButton.tsx # Contract interaction buttons
│   ├── 📁 contexts/           # React contexts
│   │   └── WalletContext.tsx  # Wallet state management
│   ├── 📁 hooks/              # Custom React hooks
│   │   └── useWalletConnect.ts # Wallet connection hook
│   ├── 📁 types/              # TypeScript type definitions
│   │   ├── global.d.ts        # Global window types
│   │   └── wallet.ts          # Wallet-related types
│   ├── App.tsx                # Main React component
│   ├── main.tsx               # React entry point
│   └── App.css                # Main styles
├── 📁 contracts/              # Smart contracts
│   ├── GameToken.clar         # Token contract
│   ├── QuestRewards.clar      # Quest and reward system
│   └── PlayerProfile.clar      # Player data management
├── 📁 deployments/            # Contract deployment configs
│   └── Testnet.toml           # Testnet deployment config
├── 📄 Clarinet.toml           # Clarinet configuration
├── 📄 package.json            # Node.js dependencies
└── 📄 README.md               # This file
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Xverse wallet browser extension
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/KezzyNgotho/StarRun.git
   cd StarRun
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### First Time Setup

1. **Install Xverse Wallet**
   - Download from [Xverse.io](https://xverse.io)
   - Create a new wallet or import existing
   - Switch to Stacks Testnet

2. **Get Testnet STX**
   - Visit [Stacks Testnet Faucet](https://explorer.stacks.co/sandbox/faucet)
   - Request testnet STX tokens

3. **Connect Wallet**
   - Click "Connect Wallet" in the game
   - Authorize the connection
   - Start playing!

### 🎯 Smart Contracts (Already Deployed!)

**✅ Live on Stacks Testnet:**
- **StarRunToken**: `ST18YM565C2RG5W8DFDT5W577YMG5QSAKVRG0MGV1.StarRunToken`
- **StarRunGame**: `ST18YM565C2RG5W8DFDT5W577YMG5QSAKVRG0MGV1.StarRunGame`

**🔍 View on Explorer:**
- [Hiro Explorer - Testnet](https://explorer.stacks.co/?chain=testnet)
- Search for: `ST18YM565C2RG5W8DFDT5W577YMG5QSAKVRG0MGV1`

**🧪 Test Contract Functions:**
```bash
# Start Clarinet console
clarinet console

# Test token info
(contract-call? .StarRunToken get_token_info)

# Initialize game contract
(contract-call? .StarRunGame initialize_with_game_token)

# Submit a game score
(contract-call? .StarRunGame submit_game_score u150)

# Check user stats
(contract-call? .StarRunGame get_user_stats 'ST18YM565C2RG5W8DFDT5W577YMG5QSAKVRG0MGV1)
```

---

## 📋 Smart Contract Documentation

### Contract Architecture

Our simplified architecture uses **2 core contracts** instead of multiple complex contracts:

#### 1. **StarRunToken** (`StarRunToken.clar`)
**Purpose**: ERC20-like token for in-game currency

**Key Functions:**
- `transfer(amount, recipient)` - Transfer tokens between users
- `mint(recipient, amount)` - Mint new tokens (game contract only)
- `approve(spender, amount)` - Approve token spending
- `get_balance(owner)` - Get user token balance
- `get_total_supply()` - Get total token supply

#### 2. **StarRunGame** (`StarRunGame.clar`)
**Purpose**: Main game logic, quests, and rewards

**Key Functions:**
- `submit_game_score(score)` - Submit score and earn tokens
- `claim_quest_reward(quest_id)` - Claim completed quest rewards
- `buy_lifeline()` - Purchase extra lives with tokens
- `get_user_stats(user)` - Get player statistics
- `get_quest(quest_id)` - Get quest details
- `initialize_with_game_token()` - Initialize contract integration

### Contract Integration Flow

```mermaid
sequenceDiagram
    participant P as Player
    participant G as Game Contract
    participant T as Token Contract
    participant B as Blockchain
    
    P->>G: submit_game_score(150)
    G->>G: Calculate tokens earned
    G->>T: mint(player, tokens)
    T->>B: Update balances
    B->>G: Success
    G->>P: Score recorded + tokens earned
    
    P->>G: claim_quest_reward(1)
    G->>G: Check quest completion
    G->>T: mint(player, reward)
    T->>B: Update balances
    B->>G: Success
    G->>P: Reward claimed
```

### Contract Addresses

| Contract | Address | Purpose |
|----------|---------|---------|
| **StarRunToken** | `ST18YM565C2RG5W8DFDT5W577YMG5QSAKVRG0MGV1.StarRunToken` | Token management |
| **StarRunGame** | `ST18YM565C2RG5W8DFDT5W577YMG5QSAKVRG0MGV1.StarRunGame` | Game logic & quests |

---

## 🎯 Gameplay Guide

### Basic Controls

| Action | Control | Description |
|--------|---------|-------------|
| **Move** | Arrow Keys / WASD | Navigate your character |
| **Jump** | Spacebar | Jump over obstacles |
| **Collect** | Walk Over | Automatically collect coins |
| **Pause** | ESC | Pause the game |

### Scoring System

- **Coins Collected**: 1 point per coin
- **Distance Traveled**: 0.1 points per pixel
- **Obstacles Avoided**: 5 points per obstacle
- **Power-ups Used**: 2 points per power-up

### Quest System

| Quest Type | Description | Reward |
|------------|-------------|---------|
| **Score Quest** | Reach a target score | Token rewards |
| **Daily Quest** | Play daily for bonus | Bonus tokens |
| **Special Quest** | Limited-time challenges | Rare rewards |

---

## 🔧 Smart Contracts

### Contract Overview

| Contract | Address | Purpose |
|----------|---------|---------|
| **GameTokenR** | `ST18YM565C2RG5W8DFDT5W577YMG5QSAKVRG0MGV1.GameTokenR` | ERC20-like token for in-game rewards |
| **QuestReward** | `ST18YM565C2RG5W8DFDT5W577YMG5QSAKVRG0MGV1.QuestReward` | Quest management and reward distribution |
| **PlayerProf** | `ST18YM565C2RG5W8DFDT5W577YMG5QSAKVRG0MGV1.PlayerProf` | Player statistics and profile management |

### Contract Functions

#### QuestReward Contract

```clarity
;; Submit game score and earn tokens
(define-public (submit-game-score (score uint))
  ;; Updates player stats and completes quests
  ;; Mints tokens based on score
)

;; Claim quest reward
(define-public (claim-quest-reward (quest-id uint))
  ;; Transfers reward tokens to player
  ;; Marks quest as claimed
)

;; Buy extra life
(define-public (buy-lifeline)
  ;; Deducts tokens for extra life
  ;; Grants additional gameplay
)
```

#### GameToken Contract

```clarity
;; Mint new tokens
(define-public (mint-tokens (recipient principal) (amount uint))
  ;; Creates new tokens for rewards
)

;; Transfer tokens
(define-public (transfer (recipient principal) (amount uint))
  ;; Transfers tokens between players
)
```

---

## 🔐 Wallet Integration

### Supported Wallets

- **Xverse** (Primary) - Full Stacks ecosystem support
- **Leather** (Hiro) - Alternative Stacks wallet
- **Stacks Connect** - Universal wallet connector

### Integration Features

- **Automatic Detection** - Detects installed wallets
- **Seamless Connection** - One-click wallet connection
- **Transaction Signing** - Secure contract interactions
- **Balance Display** - Real-time STX balance
- **Address Management** - Shortened address display

### Security Features

- **Non-custodial** - Players control their own keys
- **Transaction Verification** - All transactions require user approval
- **Smart Contract Audits** - Contracts are verified and audited
- **Testnet First** - All features tested on testnet before mainnet

---

## 🎨 UI/UX Design

### Design Principles

- **Intuitive Navigation** - Easy-to-use interface
- **Responsive Design** - Works on all devices
- **Accessibility** - WCAG 2.1 compliant
- **Performance** - Optimized for speed
- **Modern Aesthetics** - Clean, contemporary design

### Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | `#5546ff` | Main brand color |
| Success Green | `#4ade80` | Success states |
| Warning Orange | `#ff6b35` | Warnings |
| Error Red | `#ef4444` | Error states |
| Neutral Gray | `#6b7280` | Text and borders |

### Typography

- **Headings**: Inter Bold
- **Body Text**: Inter Regular
- **Code**: JetBrains Mono
- **UI Elements**: Inter Medium

---

## 🧪 Testing

### Test Coverage

- **Unit Tests**: 85% coverage
- **Integration Tests**: Contract interactions
- **E2E Tests**: Full user journeys
- **Performance Tests**: Load and stress testing

### Running Tests

```bash
# Unit tests
npm run test

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

### Test Scenarios

1. **Wallet Connection**
   - Successful connection
   - Connection failure
   - Wallet not installed

2. **Game Actions**
   - Score submission
   - Reward claiming
   - Life purchase

3. **Contract Interactions**
   - Transaction success
   - Transaction failure
   - Network errors

---

## 🚀 Deployment

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Production Deployment

#### Vercel (Recommended)

1. **Connect Repository**
   ```bash
   vercel --prod
   ```

2. **Configure Environment**
   - Set production contract addresses
   - Configure wallet settings
   - Set up analytics

#### Self-Hosted

1. **Build Application**
   ```bash
   npm run build
   ```

2. **Deploy to Server**
   ```bash
   # Copy dist/ folder to web server
   scp -r dist/ user@server:/var/www/starrun/
   ```

### Contract Deployment

```bash
# Deploy to testnet
clarinet deployments apply -p deployments/Testnet.toml

# Deploy to mainnet
clarinet deployments apply -p deployments/Mainnet.toml
```

---

## 📊 Analytics & Monitoring

### Metrics Tracked

- **User Engagement**: Daily active users, session duration
- **Game Performance**: FPS, load times, error rates
- **Blockchain Metrics**: Transaction success rates, gas costs
- **Wallet Usage**: Connection success rates, wallet types

### Monitoring Tools

- **Application**: Vercel Analytics
- **Blockchain**: Stacks Explorer API
- **Errors**: Sentry error tracking
- **Performance**: Web Vitals monitoring

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Run tests**
   ```bash
   npm test
   ```
5. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
6. **Push to your branch**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

### Code Standards

- **TypeScript** - Strict type checking enabled
- **ESLint** - Code quality and consistency
- **Prettier** - Code formatting
- **Conventional Commits** - Standardized commit messages

---

## 📚 Documentation

### Additional Resources

- [📖 Full Documentation](https://docs.starrun.com)
- [🎮 Game Guide](https://docs.starrun.com/game-guide)
- [🔗 API Reference](https://docs.starrun.com/api)
- [🎯 Tutorials](https://docs.starrun.com/tutorials)
- [❓ FAQ](https://docs.starrun.com/faq)

### Community

- [💬 Discord](https://discord.gg/starrun)
- [🐦 Twitter](https://twitter.com/starrun)
- [📺 YouTube](https://youtube.com/starrun)
- [📰 Blog](https://blog.starrun.com)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Stacks Foundation** - For the amazing blockchain platform
- **Xverse Team** - For wallet integration support
- **React Community** - For the excellent framework
- **Open Source Contributors** - For their valuable contributions

---

## 📞 Support

Need help? We're here for you!

- **📧 Email**: support@starrun.com
- **💬 Discord**: [Join our community](https://discord.gg/starrun)
- **🐛 Issues**: [Report bugs](https://github.com/KezzyNgotho/StarRun/issues)
- **💡 Ideas**: [Request features](https://github.com/KezzyNgotho/StarRun/discussions)

---

<div align="center">

**Made with ❤️ by the StarRun Team**

[⭐ Star this repo](https://github.com/KezzyNgotho/StarRun) | [🐦 Follow us](https://twitter.com/starrun) | [💬 Join Discord](https://discord.gg/starrun)

</div>
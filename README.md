# Basic Escrow - Day 9 Project

A decentralized escrow service that holds funds until predefined conditions are met, ensuring secure peer-to-peer transactions without intermediaries.

## 🎯 Project Overview

This project implements a trustless escrow system where:
- **Buyer** deposits funds for a purchase/service
- **Seller** provides goods/services 
- **Arbiter** (optional) resolves disputes
- Funds are automatically released when conditions are met

## ✨ Features

### Smart Contract Features
- **Secure Fund Holding** - ETH locked until release conditions
- **Multi-Party Escrow** - Buyer, Seller, and optional Arbiter roles
- **Dispute Resolution** - Arbiter can resolve conflicts
- **Automatic Release** - Funds released when both parties agree
- **Refund Mechanism** - Buyer protection for failed transactions
- **Emergency Functions** - Cancel escrow under specific conditions
- **Gas Optimized** - Efficient contract operations

### Frontend Features
- **Responsive Design** - Mobile-first with Tailwind CSS
- **Wallet Integration** - Connect with MetaMask and other wallets
- **Real-time Updates** - Live escrow status tracking
- **Transaction History** - View all escrow activities
- **Role-based UI** - Different interfaces for buyers/sellers/arbiters
- **Status Indicators** - Clear visual feedback on escrow states
- **Error Handling** - User-friendly error messages

## 🛠 Tech Stack

### Smart Contract
- **Solidity ^0.8.19** - Smart contract development
- **Hardhat** - Development framework
- **OpenZeppelin** - Security standards
- **Ethers.js** - Blockchain interaction

### Frontend
- **React 18+** - UI framework
- **Tailwind CSS** - Styling
- **Wagmi** - React hooks for Ethereum
- **RainbowKit** - Wallet connection
- **Viem** - TypeScript Ethereum library

### Network
- **Base Sepolia Testnet**
- **Chain ID**: 84532
- **RPC**: https://sepolia.base.org
- **Explorer**: https://sepolia.basescan.org

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MetaMask wallet
- Base Sepolia ETH (from faucet)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/basic-escrow
cd basic-escrow
```

2. **Install dependencies**
```bash
# Install contract dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
```

3. **Environment Setup**
```bash
# Copy environment files
cp .env.example .env
cp frontend/.env.example frontend/.env

# Add your private key and RPC URL to .env
PRIVATE_KEY=your_wallet_private_key
BASE_SEPOLIA_RPC=https://sepolia.base.org
```

4. **Deploy Smart Contract**
```bash
# Compile contracts
npx hardhat compile

# Deploy to Base Sepolia
npx hardhat run scripts/deploy.js --network baseSepolia

# Verify contract (optional)
npx hardhat verify CONTRACT_ADDRESS --network baseSepolia
```

5. **Start Frontend**
```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000` to use the application.

## 📝 Smart Contract API

### Core Functions

#### `createEscrow(address _seller, address _arbiter, string memory _description)`
- Creates a new escrow with ETH deposit
- **Parameters**: seller address, arbiter address, description
- **Payable**: Yes (ETH amount to escrow)

#### `confirmReceived(uint256 _escrowId)`
- Buyer confirms receipt of goods/services
- Releases funds to seller
- **Access**: Buyer only

#### `confirmDelivery(uint256 _escrowId)`
- Seller confirms delivery completion
- Enables buyer to release funds
- **Access**: Seller only

#### `releaseFunds(uint256 _escrowId)`
- Releases escrowed funds to seller
- **Access**: Buyer or Arbiter

#### `refundBuyer(uint256 _escrowId)`
- Refunds escrowed funds to buyer
- **Access**: Seller or Arbiter

#### `resolveDispute(uint256 _escrowId, bool _favorBuyer)`
- Arbiter resolves disputes
- **Access**: Arbiter only

### Events

```solidity
event EscrowCreated(uint256 indexed escrowId, address buyer, address seller, uint256 amount);
event FundsReleased(uint256 indexed escrowId, address seller, uint256 amount);
event FundsRefunded(uint256 indexed escrowId, address buyer, uint256 amount);
event DisputeRaised(uint256 indexed escrowId, address raisedBy);
event DisputeResolved(uint256 indexed escrowId, bool favorBuyer);
```

## 🎮 How to Use

### Creating an Escrow
1. Connect your wallet to Base Sepolia
2. Enter seller's address
3. Enter arbiter's address (optional)
4. Add description of goods/services
5. Enter ETH amount to escrow
6. Click "Create Escrow"

### As a Seller
1. View escrows where you're the seller
2. Confirm delivery when goods/services provided
3. Wait for buyer confirmation or arbiter resolution

### As a Buyer
1. View your created escrows
2. Confirm receipt when satisfied with delivery
3. Raise disputes if needed

### As an Arbiter
1. View escrows where you're the arbiter
2. Investigate disputes objectively
3. Release funds to appropriate party

## 🧪 Testing

### Run Contract Tests
```bash
npx hardhat test
```

### Test Coverage
```bash
npx hardhat coverage
```

### Frontend Testing
```bash
cd frontend
npm run test
```

## 📊 Project Structure

```
basic-escrow/
├── contracts/
│   ├── BasicEscrow.sol          # Main escrow contract
│   └── interfaces/
│       └── IBasicEscrow.sol     # Contract interface
├── scripts/
│   ├── deploy.js                # Deployment script
│   └── interact.js              # Contract interaction examples
├── test/
│   └── BasicEscrow.test.js      # Contract tests
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EscrowCreator.jsx
│   │   │   ├── EscrowList.jsx
│   │   │   ├── EscrowDetails.jsx
│   │   │   └── WalletConnect.jsx
│   │   ├── hooks/
│   │   │   ├── useEscrow.js
│   │   │   └── useContract.js
│   │   ├── utils/
│   │   │   └── constants.js
│   │   └── App.jsx
│   └── public/
├── hardhat.config.js
└── README.md
```

## 🔒 Security Features

- **Reentrancy Protection** - Uses OpenZeppelin's ReentrancyGuard
- **Access Control** - Role-based function restrictions
- **Input Validation** - Comprehensive parameter checking
- **Safe Math** - Overflow protection with Solidity 0.8+
- **Emergency Pause** - Contract can be paused if needed

## 💡 Key Learning Outcomes

- **Escrow Mechanics** - Understanding trustless intermediation
- **Multi-party Contracts** - Managing multiple stakeholders
- **State Management** - Complex contract state transitions
- **Dispute Resolution** - Implementing arbitration systems
- **Gas Optimization** - Efficient contract design
- **Frontend Integration** - Complex UI state management

## 🎯 Possible Extensions

1. **Multi-token Support** - Accept ERC20 tokens
2. **Milestone Payments** - Release funds in stages
3. **Reputation System** - Track user reliability
4. **Insurance Integration** - Optional escrow insurance
5. **Automated Oracles** - External condition verification
6. **Fee Structure** - Service fees for escrow usage

## 🐛 Common Issues & Solutions

### Contract Issues
- **"Insufficient funds"** - Ensure enough ETH in wallet
- **"Not authorized"** - Check if you're the correct role
- **"Escrow not found"** - Verify escrow ID exists

### Frontend Issues
- **Wallet not connecting** - Check network (Base Sepolia)
- **Transactions failing** - Increase gas limit
- **Data not loading** - Refresh page or check RPC connection

## 📚 Additional Resources

- [Solidity Documentation](https://docs.soliditylang.org/)
- [Base Network Docs](https://docs.base.org/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Hardhat Documentation](https://hardhat.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OpenZeppelin for security standards
- Base team for the excellent L2 solution
- Ethereum community for foundational work

---

**Happy Building! 🚀**

*This project is part of the 100 Solidity + React + Tailwind Projects series for Base Sepolia testing.*
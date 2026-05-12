# 🎫 TicketCipher - Blockchain-Based Event Ticketing System

A decentralized event ticketing platform where each ticket is a non-fungible token (NFT) with smart contract features.

## ✨ Features

- **Secure Authentication**: User login and registration system
- **Event Dashboard**: Browse sports, concerts, and other events
- **NFT Tickets**: Each ticket is a unique blockchain token
- **Smart Contracts**: Automated ticket validation and resale controls
- **Multi-Utility**: Tickets provide access, discounts, and rewards
- **Seat Allocation**: Revealed 2 days before event
- **Resale Controls**: Maximum resale price limits
- **Expiration**: Tickets automatically expire after event date

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MetaMask wallet extension
- MongoDB (local or cloud)

### Installation

1. **Clone and setup**
```bash
git clone <repository-url>
cd event-ticketing-system
npm install
```

2. **Environment Setup**
```bash
cp .env.example .env
# Fill in your configuration
```

3. **Start Development**
```bash
# Terminal 1: Start backend
cd backend && npm run dev

# Terminal 2: Start frontend
cd frontend && npm start

# Terminal 3: Deploy smart contracts
cd smart-contracts && npm run deploy
```

4. **Open Browser**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 📁 Project Structure

```
├── frontend/          # React application
├── backend/           # Node.js/Express server
├── smart-contracts/   # Solidity smart contracts
├── docs/             # Documentation
└── README.md         # This file
```

## 🎯 Time Estimation

- **Setup & Basic Structure**: 2-3 hours
- **Frontend Development**: 4-6 hours
- **Backend API**: 3-4 hours
- **Smart Contracts**: 2-3 hours
- **Integration & Testing**: 2-3 hours
- **Total**: 13-19 hours (2-3 days for a beginner)

## 🔧 Technologies Used

- **Frontend**: React, Material-UI, Web3.js
- **Backend**: Node.js, Express, MongoDB
- **Blockchain**: Ethereum, Solidity, Hardhat
- **Authentication**: JWT, bcrypt
- **Database**: MongoDB with Mongoose

## 📚 Learning Path

1. **Day 1**: Setup and basic React components
2. **Day 2**: Backend API and database
3. **Day 3**: Smart contracts and integration
4. **Day 4**: Testing and deployment

## 🆘 Need Help?

- Check the `docs/` folder for detailed guides
- Review code comments for explanations
- Each component has its own README

---

**Note**: This is designed for beginners! Each file has detailed comments explaining what the code does.

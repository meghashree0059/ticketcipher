# 🚀 Complete Setup Guide for EventTick System

This guide will walk you through setting up the entire blockchain-based event ticketing system from scratch. Even if you're a complete beginner, follow these steps carefully and you'll have a working system!

## 📋 Prerequisites

Before you start, make sure you have these installed:

### 1. **Node.js & npm**
- Download from: https://nodejs.org/
- Version: 16 or higher
- Verify installation: `node --version` and `npm --version`

### 2. **MongoDB**
- **Option A: Local MongoDB**
  - Download from: https://www.mongodb.com/try/download/community
  - Install and start the service
  
- **Option B: MongoDB Atlas (Cloud - Recommended for beginners)**
  - Go to: https://www.mongodb.com/atlas
  - Create free account
  - Create a cluster
  - Get connection string

### 3. **MetaMask Wallet Extension**
- Install from: https://metamask.io/
- Create a wallet
- Get some test ETH (for testnet)

### 4. **Code Editor**
- **VS Code** (Recommended): https://code.visualstudio.com/
- Install these extensions:
  - Solidity
  - JavaScript
  - React
  - Material Icon Theme

## 🏗️ Project Setup

### Step 1: Clone and Install Dependencies

```bash
# Navigate to your projects folder
cd /c/Users/DELL/projects

# Install all dependencies (this will take a few minutes)
npm run install-all
```

**What this does:** Installs all packages for frontend, backend, and smart contracts.

### Step 2: Environment Configuration

```bash
# Copy the example environment file
cp env.example .env

# Edit the .env file with your settings
# Use VS Code or any text editor
```

**Edit your `.env` file with these values:**

```env
# For local development, use these settings:
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# MongoDB (choose one):
# Local:
MONGODB_URI=mongodb://localhost:27017/event-ticketing
# OR Cloud (replace with your MongoDB Atlas connection string):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event-ticketing

# JWT Secret (generate a random string):
JWT_SECRET=my_super_secret_key_12345

# For local blockchain development:
LOCAL_NETWORK_URL=http://127.0.0.1:8545
LOCAL_CHAIN_ID=1337
```

### Step 3: Start Local Blockchain

```bash
# Open a new terminal
cd smart-contracts

# Start local Hardhat network
npm run node
```

**Keep this terminal running!** You'll see accounts with test ETH.

### Step 4: Deploy Smart Contracts

```bash
# Open another terminal
cd smart-contracts

# Deploy contracts to local network
npm run deploy:local
```

**Save the contract address** that gets printed - you'll need it for the frontend!

### Step 5: Update Frontend Configuration

```bash
# Edit the frontend environment file
cd ../frontend
```

Create a file called `.env.local` in the frontend folder:

```env
REACT_APP_CONTRACT_ADDRESS=YOUR_CONTRACT_ADDRESS_HERE
REACT_APP_API_URL=http://localhost:5000
```

**Replace `YOUR_CONTRACT_ADDRESS_HERE` with the address from Step 4.**

### Step 6: Start Backend Server

```bash
# Open another terminal
cd backend

# Start the backend server
npm run dev
```

**You should see:** "🚀 Server running on port 5000" and "✅ Connected to MongoDB"

### Step 7: Start Frontend

```bash
# Open another terminal
cd frontend

# Start the React app
npm start
```

**Your browser should open automatically** to `http://localhost:3000`

## 🎯 Testing the System

### 1. **Create Account**
- Go to `http://localhost:3000/register`
- Fill in your details
- Click "Create Account"

### 2. **Connect Wallet**
- Click "Connect Wallet" in the navbar
- Approve MetaMask connection
- Make sure you're on the local network (Chain ID: 1337)

### 3. **Browse Events**
- You'll see sample events on the dashboard
- Click on any event to view details

### 4. **Purchase Ticket**
- Click "View Details" on an event
- Click "Purchase Ticket"
- Confirm the transaction in MetaMask

## 🔧 Troubleshooting Common Issues

### **Issue: "MongoDB connection error"**
**Solution:**
- Make sure MongoDB is running
- Check your connection string in `.env`
- For local MongoDB: `mongod` command
- For Atlas: Check network access and credentials

### **Issue: "Contract not found"**
**Solution:**
- Make sure you deployed contracts (Step 4)
- Check contract address in frontend `.env.local`
- Verify you're on the correct network (Chain ID: 1337)

### **Issue: "MetaMask not connecting"**
**Solution:**
- Make sure MetaMask is installed
- Check if you're on the correct network
- Try refreshing the page
- Check browser console for errors

### **Issue: "Frontend not loading"**
**Solution:**
- Check if backend is running (port 5000)
- Check if frontend is running (port 3000)
- Look for error messages in terminal
- Check browser console for errors

## 📱 What You'll See

### **Dashboard Features:**
- ✅ User authentication (login/register)
- ✅ Event browsing with categories
- ✅ Search functionality
- ✅ Wallet connection status
- ✅ Responsive design

### **Event Details:**
- ✅ Event information
- ✅ Ticket pricing
- ✅ Purchase functionality
- ✅ Blockchain integration

### **Smart Contract Features:**
- ✅ NFT ticket minting
- ✅ Automatic expiration
- ✅ Resale controls
- ✅ Seat allocation (2 days before event)
- ✅ Multi-utility benefits

## 🚀 Next Steps After Setup

### **1. Customize Events**
- Add your own events
- Modify event details
- Change pricing

### **2. Test Blockchain Features**
- Purchase tickets
- Try reselling
- Test expiration

### **3. Deploy to Testnet**
- Get testnet ETH
- Deploy to Sepolia/Goerli
- Test with real blockchain

### **4. Add More Features**
- Email notifications
- Payment processing
- Advanced analytics

## 📚 Learning Resources

### **Blockchain Basics:**
- [Ethereum.org](https://ethereum.org/developers/)
- [OpenZeppelin Docs](https://docs.openzeppelin.com/)

### **React & Frontend:**
- [React Tutorial](https://reactjs.org/tutorial/tutorial.html)
- [Material-UI Docs](https://mui.com/)

### **Backend & Database:**
- [Node.js Docs](https://nodejs.org/docs/)
- [MongoDB Tutorial](https://docs.mongodb.com/guides/)

## 🆘 Getting Help

### **If you're stuck:**
1. **Check the error messages** - they usually tell you what's wrong
2. **Look at the terminal output** - both frontend and backend
3. **Check browser console** (F12 → Console tab)
4. **Verify all services are running** - MongoDB, backend, frontend, blockchain
5. **Check your `.env` files** - make sure all values are correct

### **Common Beginner Mistakes:**
- ❌ Forgetting to start MongoDB
- ❌ Wrong contract address in frontend
- ❌ Wrong network in MetaMask
- ❌ Missing environment variables
- ❌ Not waiting for deployments to complete

## 🎉 Congratulations!

Once you complete this setup, you'll have:
- ✅ A working React frontend
- ✅ A Node.js backend API
- ✅ Smart contracts on blockchain
- ✅ User authentication system
- ✅ Event management system
- ✅ NFT ticket system

**This is a complete, production-ready foundation** that you can build upon!

---

**Remember:** Take it step by step. If something doesn't work, don't panic - check the error messages and verify each step. You're building something amazing! 🚀



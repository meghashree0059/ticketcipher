@echo off
echo ========================================
echo 🎫 EventTick System - Quick Start
echo ========================================
echo.

echo 📋 Checking prerequisites...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found! Please install Node.js first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm not found! Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm found!
echo.

echo 🚀 Starting setup process...
echo.

echo Step 1: Installing dependencies...
npm run install-all
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies!
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully!
echo.

echo Step 2: Setting up environment...
if not exist .env (
    copy env.example .env
    echo ✅ Environment file created!
    echo ⚠️  Please edit .env file with your settings before continuing
    echo.
    pause
) else (
    echo ✅ Environment file already exists
)

echo.
echo Step 3: Starting local blockchain...
echo 📝 Starting Hardhat network in new terminal...
start "Hardhat Network" cmd /k "cd smart-contracts && npm run node"

echo.
echo ⏳ Waiting for blockchain to start...
timeout /t 5 /nobreak >nul

echo.
echo Step 4: Deploying smart contracts...
echo 📝 Deploying contracts in new terminal...
start "Contract Deployment" cmd /k "cd smart-contracts && npm run deploy:local"

echo.
echo ========================================
echo 🎉 Setup completed!
echo ========================================
echo.
echo 📋 Next steps:
echo 1. Wait for contract deployment to complete
echo 2. Copy the contract address from the deployment terminal
echo 3. Create frontend/.env.local with the contract address
echo 4. Start backend: cd backend && npm run dev
echo 5. Start frontend: cd frontend && npm start
echo.
echo 📖 See SETUP_GUIDE.md for detailed instructions
echo.
pause



@echo off
echo ========================================
echo  Fishing Net Shop - Installation
echo ========================================
echo.

echo [1/4] Installing backend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo [2/4] Installing frontend dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies
    cd ..
    pause
    exit /b 1
)
cd ..
echo Frontend dependencies installed successfully!
echo.

echo [3/4] Setting up environment file...
if not exist .env (
    copy .env.example .env
    echo .env file created! Please edit it with your configuration.
) else (
    echo .env file already exists.
)
echo.

echo [4/4] Installation complete!
echo.
echo ========================================
echo  Next Steps:
echo ========================================
echo 1. Edit .env file with your MongoDB URI and JWT secret
echo 2. Start MongoDB service: net start MongoDB
echo 3. Seed the database: node server/seed.js
echo 4. Run the app: npm run dev
echo.
echo For detailed instructions, see SETUP_GUIDE.md
echo ========================================
echo.
pause

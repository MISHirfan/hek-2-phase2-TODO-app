@echo off
REM Start the Todo Full-Stack Application

echo Starting Todo Full-Stack Web Application...
echo.

REM Check if backend is already running
netstat -an | findstr :8000 >nul
if %errorlevel% == 0 (
    echo Error: Port 8000 (backend) is already in use.
    echo Please close any application using port 8000 and try again.
    pause
    exit /b 1
)

REM Check if frontend is already running
netstat -an | findstr :3000 >nul
if %errorlevel% == 0 (
    echo Error: Port 3000 (frontend) is already in use.
    echo Please close any application using port 3000 and try again.
    pause
    exit /b 1
)

echo Ports are available.
echo.

REM Start backend server in a new window
echo Starting backend server...
start "Todo Backend" cmd /k "cd backend && python -m src.main"

REM Small delay to let backend start
timeout /t 3 /nobreak >nul

REM Start frontend server in a new window
echo Starting frontend server...
start "Todo Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ===========================================
echo APPLICATION IS RUNNING!
echo ===========================================
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo The application will be available at: http://localhost:3000
echo ===========================================
echo.
echo Press any key to exit...
pause >nul
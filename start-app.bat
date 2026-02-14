@echo off
REM Script to start both backend and frontend servers

echo Starting Todo Full-Stack Web Application...
echo.

REM Start backend in a new command window
start "Backend Server" cmd /k "cd backend && python -m src.api.main"

REM Small delay to let backend start
timeout /t 3 /nobreak >nul

REM Start frontend in a new command window
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo Both servers are starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C in each terminal window to stop the servers.
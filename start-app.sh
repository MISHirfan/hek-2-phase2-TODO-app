#!/bin/bash

# Script to start both backend and frontend servers

echo "Starting Todo Full-Stack Web Application..."
echo

# Start backend in the background
cd backend
python -m src.api.main > backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Small delay to let backend start
sleep 3

# Start frontend in the background
cd frontend
npm run dev > frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

echo "Both servers are starting..."
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:3000"
echo
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo
echo "Press Ctrl+C to stop the servers."

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
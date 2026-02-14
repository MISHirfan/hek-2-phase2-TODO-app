# Start the Todo Full-Stack Application

echo "Starting Todo Full-Stack Web Application..."
echo ""

# Function to check if a port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo "Port $port is already in use. Please close the application using this port."
        exit 1
    fi
}

# Check if required ports are available
echo "Checking port availability..."
check_port 8000  # Backend port
check_port 3000  # Frontend port
echo "Ports are available."
echo ""

# Start backend server in the background
echo "Starting backend server..."
cd backend
python -m src.main > backend.log 2>&1 &
BACKEND_PID=$!
cd ..

echo "Backend server started with PID: $BACKEND_PID"
echo "Backend logs available at: backend.log"
echo ""

# Wait a moment for the backend to start
sleep 3

# Start frontend server in the background
echo "Starting frontend server..."
cd frontend
npm run dev > frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

echo "Frontend server started with PID: $FRONTEND_PID"
echo "Frontend logs available at: frontend.log"
echo ""

echo "==========================================="
echo "APPLICATION IS RUNNING!"
echo "==========================================="
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:3000"
echo ""
echo "To stop the application, run: kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "Check logs with:"
echo "- tail -f backend.log"
echo "- tail -f frontend.log"
echo "==========================================="

# Wait for both processes to complete
wait $BACKEND_PID $FRONTEND_PID
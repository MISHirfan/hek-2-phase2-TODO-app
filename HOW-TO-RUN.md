# How to Run the Todo Full-Stack Web Application

## Quick Start Instructions

### Method 1: Using the Batch Script (Windows)
1. Double-click the `start-app.bat` file in the project root
2. Two command windows will open automatically
3. The backend will start on `http://localhost:8000`
4. The frontend will start on `http://localhost:3000`
5. Open your browser and go to `http://localhost:3000`

### Method 2: Manual Start (Step-by-Step)

#### Step 1: Start the Backend Server
1. Open a command prompt/terminal
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the backend server:
   ```bash
   python -m src.api.main
   ```
5. Keep this terminal running

#### Step 2: Start the Frontend Server
1. Open a NEW command prompt/terminal (don't close the first one)
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
5. Keep this terminal running

#### Step 3: Access the Application
1. Open your browser
2. Go to `http://localhost:3000`
3. The application should now be running

### Method 3: Using npm Scripts (if Node.js is installed)
1. Install dependencies for the whole project:
   ```bash
   npm run setup
   ```
2. Run both servers simultaneously:
   ```bash
   npm run dev
   ```

## Important Notes

- The backend server must be running before the frontend can connect to it
- If you get an error about ports being in use, close other applications using ports 8000 or 3000
- Make sure you have Python 3.11+ and Node.js 18+ installed
- The first time you run the application, it may take a few seconds to initialize

## Troubleshooting

### If the backend doesn't start:
- Make sure Python is installed and in your PATH
- Check that you're in the backend directory when running the command
- Verify that port 8000 is not being used by another application

### If the frontend doesn't start:
- Make sure Node.js and npm are installed
- Check that you're in the frontend directory when running the command
- Verify that port 3000 is not being used by another application

### If the frontend can't connect to the backend:
- Verify both servers are running
- Check that the `NEXT_PUBLIC_API_BASE_URL` in `frontend/.env.local` points to `http://localhost:8000`
- Make sure the backend server is fully started before starting the frontend

## Stopping the Servers

To stop either server, go to its respective terminal window and press `Ctrl+C`.

## Next Steps

Once the application is running:
1. Go to `http://localhost:3000`
2. Click on "Sign up" to create a new account
3. Log in with your credentials
4. Start creating and managing your tasks
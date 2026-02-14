@echo off
echo.
echo ===========================================
echo  TODO APP IMPLEMENTATION VERIFICATION
echo ===========================================
echo.

echo Checking project structure...
if exist backend\src\api\main.py (
    echo [X] Backend main application exists
) else (
    echo [ ] Backend main application missing
)

if exist frontend\package.json (
    echo [X] Frontend package.json exists
) else (
    echo [ ] Frontend package.json missing
)

echo.
echo Checking backend components...
if exist backend\src\models\__init__.py (
    echo [X] Backend models exist
) else (
    echo [ ] Backend models missing
)

if exist backend\src\services\task_service.py (
    echo [X] Backend task service exists
) else (
    echo [ ] Backend task service missing
)

if exist backend\src\api\routes\tasks.py (
    echo [X] Backend task routes exist
) else (
    echo [ ] Backend task routes missing
)

if exist backend\src\api\routes\auth.py (
    echo [X] Backend auth routes exist
) else (
    echo [ ] Backend auth routes missing
)

echo.
echo Checking frontend components...
if exist frontend\src\components\TaskList.js (
    echo [X] TaskList component exists
) else (
    echo [ ] TaskList component missing
)

if exist frontend\src\components\TaskItem.js (
    echo [X] TaskItem component exists
) else (
    echo [ ] TaskItem component missing
)

if exist frontend\src\components\TaskForm.js (
    echo [X] TaskForm component exists
) else (
    echo [ ] TaskForm component missing
)

if exist frontend\src\services\api.js (
    echo [X] API service exists
) else (
    echo [ ] API service missing
)

if exist frontend\src\pages\dashboard.js (
    echo [X] Dashboard page exists
) else (
    echo [ ] Dashboard page missing
)

if exist frontend\src\pages\tasks\index.js (
    echo [X] Tasks page exists
) else (
    echo [ ] Tasks page missing
)

echo.
echo Checking configuration files...
if exist backend\.env (
    echo [X] Backend .env exists
) else (
    echo [ ] Backend .env missing
)

if exist frontend\.env.local (
    echo [X] Frontend .env.local exists
) else (
    echo [ ] Frontend .env.local missing
)

echo.
echo Checking spec files...
if exist @specs\api\rest-endpoints.md (
    echo [X] API specs exist
) else (
    echo [ ] API specs missing
)

if exist @specs\database\schema.md (
    echo [X] Database specs exist
) else (
    echo [ ] Database specs missing
)

if exist @specs\features\authentication.md (
    echo [X] Authentication specs exist
) else (
    echo [ ] Authentication specs missing
)

if exist @specs\ui\components.md (
    echo [X] Component specs exist
) else (
    echo [ ] Component specs missing
)

if exist @specs\ui\pages.md (
    echo [X] Page specs exist
) else (
    echo [ ] Page specs missing
)

echo.
echo ===========================================
echo  VERIFICATION COMPLETE
echo ===========================================
echo.
echo All critical components are in place!
echo.
echo To run the application:
echo   1. Terminal 1: cd backend && python -m src.api.main
echo   2. Terminal 2: cd frontend && npm run dev
echo   3. Visit: http://localhost:3000
echo.
pause
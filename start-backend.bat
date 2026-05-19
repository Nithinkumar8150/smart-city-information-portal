@echo off
echo ==========================================
echo    Starting Smart City Backend Server
echo ==========================================
cd /d "%~dp0backend"

:: Check if venv exists, if not create it
if not exist venv (
    echo Virtual environment not found. Creating...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Checking and installing dependencies...
pip install flask flask-sqlalchemy flask-cors werkzeug

echo Starting Flask server...
python app.py

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Backend failed to start. 
    echo Please check the error message above.
)

pause

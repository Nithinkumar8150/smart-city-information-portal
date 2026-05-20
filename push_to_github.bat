@echo off
echo ==========================================
echo  Smart City Project - GitHub Upload Tool
echo ==========================================
echo.

set GIT_CMD=

:: 1. Check if git is in PATH
where git >nul 2>nul
if %errorlevel% equ 0 set GIT_CMD=git

:: 2. If not found, check C:\Program Files\Git\cmd\git.exe
if "%GIT_CMD%"=="" if exist "C:\Program Files\Git\cmd\git.exe" set GIT_CMD=C:\Program Files\Git\cmd\git.exe

:: 3. If not found, check C:\Program Files (x86)\Git\cmd\git.exe
if "%GIT_CMD%"=="" if exist "C:\Program Files (x86)\Git\cmd\git.exe" set GIT_CMD=C:\Program Files (x86)\Git\cmd\git.exe

:: 4. If not found, check AppData
if "%GIT_CMD%"=="" if exist "%USERPROFILE%\AppData\Local\Programs\Git\cmd\git.exe" set GIT_CMD=%USERPROFILE%\AppData\Local\Programs\Git\cmd\git.exe

:: Check if we found it
if "%GIT_CMD%"=="" (
    echo [ERROR] Git is not recognized in PATH and was not found in common folders.
    echo Please make sure Git is installed or restart your computer.
    echo You can download Git from: https://git-scm.com/
    echo.
    pause
    exit /b
)

echo Git found at: "%GIT_CMD%"
echo.

:: Initialize git repository if not already done
if not exist .git (
    echo Initializing Git repository...
    "%GIT_CMD%" init
)

:: Stage all files (respecting .gitignore)
echo Staging files...
"%GIT_CMD%" add .

:: Commit files
echo Committing files...
"%GIT_CMD%" commit -m "Initial commit"

:: Set remote origin to your repository
echo.
echo Setting repository URL...
"%GIT_CMD%" remote remove origin >nul 2>nul
"%GIT_CMD%" remote add origin https://github.com/Nithinkumar8150/smart-city-information-portal.git

:: Rename branch to main
"%GIT_CMD%" branch -M main

:: Push to main branch
echo.
echo Pushing to GitHub...
echo (If prompted, please log in or authorize GitHub in the browser window that opens.)
echo.
"%GIT_CMD%" push -u origin main

echo.
echo ==========================================
echo  Process completed!
echo ==========================================
pause

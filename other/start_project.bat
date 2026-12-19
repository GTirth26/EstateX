@echo off
title EstateX AI Platform Launcher
color 0B

echo ========================================================
echo               ESTATEX AI PLATFORM LAUNCHER              
echo ========================================================
echo.

cd /d "%~dp0.."

:: 1. Cleanly terminate any orphan processes on port 5000 and 5173
echo [System] Freeing network ports 5000 and 5173...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000 ^| findstr LISTENING 2^>nul') do taskkill /f /pid %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5173 ^| findstr LISTENING 2^>nul') do taskkill /f /pid %%a >nul 2>&1

:: 2. Check and seed database / mock data
echo [System] Verifying canonical estate database & roles...
cd /d "%~dp0..\backend"
call node src/seeder.js -d >nul 2>&1
cd /d "%~dp0.."

echo [1/3] Starting Backend Express API Server (Port 5000)...
start "EstateX Backend API" /d "%~dp0..\backend" cmd /k node src/app.js

ping 127.0.0.1 -n 3 >nul

echo [2/3] Starting Frontend React Vite Server (Port 5173)...
start "EstateX Frontend React" /d "%~dp0..\frontend" cmd /k npm run dev -- --port 5173

ping 127.0.0.1 -n 3 >nul

echo [3/3] Opening EstateX in Web Browser...
start chrome "http://localhost:5173" || start "" "http://localhost:5173"

echo.
echo ========================================================
echo Servers active! EstateX AI Platform is online.
echo Frontend App: http://localhost:5173/
echo Backend API:  http://localhost:5000/api/status
echo ========================================================
exit


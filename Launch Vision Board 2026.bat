@echo off
title Vision Board 2026 Launcher
echo Starting your Vision Board Journey...
cd /d "C:\Users\Ashraf\.gemini\antigravity\scratch\vision_board_2026"

:: Start the browser
timeout /t 2 >nul
start "" "http://localhost:5173"

:: Start the server
npm run dev

pause

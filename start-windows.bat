@echo off
setlocal
cd /d "%~dp0"
echo.
echo ================================================
echo Ajay CV Studio - Windows Starter
echo ================================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js LTS, then reopen this file.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Install Node.js LTS, then reopen this file.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing project dependencies...
  call npm install
  if errorlevel 1 (
    echo npm install failed.
    pause
    exit /b 1
  )
)
echo Installing Playwright Chromium for PDF export...
call npm run pdf:install
if errorlevel 1 (
  echo Playwright browser install failed. You can still use Print / Save PDF fallback.
)
echo.
echo Starting app at http://localhost:3000
echo Press Ctrl+C in this window to stop.
echo.
call npm run dev
pause

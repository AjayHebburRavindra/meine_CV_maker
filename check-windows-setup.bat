@echo off
setlocal
cd /d "%~dp0"
echo Checking Node.js...
node -v
if errorlevel 1 echo Node.js missing.
echo.
echo Checking npm...
npm -v
if errorlevel 1 echo npm missing.
echo.
echo Checking package.json...
if exist package.json (echo package.json found.) else (echo package.json missing.)
echo.
echo Checking Playwright install command...
npm run pdf:install -- --help >nul 2>nul
if errorlevel 1 (echo Playwright not installed yet. Run npm install first.) else (echo Playwright command available.)
echo.
pause

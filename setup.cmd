@echo off
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 20 or newer first. & exit /b 1)
call npm.cmd install --no-audit --no-fund || exit /b 1
call npm.cmd run setup || exit /b 1
echo Setup finished. Run start.cmd. Check the above log for failed media downloads.

@echo off
setlocal EnableExtensions EnableDelayedExpansion

REM Always run from this script's folder
pushd "%~dp0"

REM Never keep PHP server log file
if exist ".php-server.log" del /f /q ".php-server.log" > nul 2>&1

echo Starting PHP Server and BrowserSync...
echo.

REM Start PHP server in background (no extra window)
echo Starting PHP built-in server on http://localhost:3000 ...
start "php-server" /B php -S localhost:3000 -t . > nul 2>&1

REM Wait until something is LISTENING on port 3000, then capture PID
set "PHP_PID="
set "_tries=20"
:wait_php
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /R /C:":3000 .*LISTENING"') do (
	set "PHP_PID=%%p"
	goto :php_started
)
set /a _tries-=1
if %_tries% LEQ 0 goto :php_failed
timeout /t 1 /nobreak > nul
goto :wait_php

:php_failed
echo.
echo Failed to start PHP server or bind port 3000.
echo - Ensure PHP is installed and available in PATH
echo - Ensure nothing else is using port 3000
popd
exit /b 1

:php_started

REM Start BrowserSync (blocks until you stop it)
echo Starting BrowserSync...
npx browser-sync start --proxy "localhost:3000" --files "**/*.php" "**/*.html" "**/*.css" "**/*.js" --no-notify

REM Cleanup: Stop PHP server when BrowserSync exits
echo.
echo Stopping PHP server (PID %PHP_PID%)...
taskkill /F /PID %PHP_PID% > nul 2>&1

popd
echo Done!
pause
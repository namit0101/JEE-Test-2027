@echo off
rem ============================================================
rem  JEE Main 2027 Portal - START
rem  Double-click to start the portal on this laptop and open it
rem  in your browser. Close the "JEE 2027 server" window to stop.
rem ============================================================
setlocal
cd /d "%~dp0"
set "PORT=5500"
set "URL=http://127.0.0.1:%PORT%/"
title JEE Main 2027 - Start

netstat -ano | findstr /R /C:"127.0.0.1:%PORT% .*LISTENING" >nul
if %errorlevel%==0 (
  echo The portal is already running.
) else (
  echo Starting the JEE Main 2027 portal...
  start "JEE 2027 server - close this window to stop" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1" -Port %PORT%
)

set /a TRIES=0
:waitloop
netstat -ano | findstr /R /C:"127.0.0.1:%PORT% .*LISTENING" >nul
if %errorlevel%==0 goto running
set /a TRIES+=1
if %TRIES% GEQ 15 goto notrunning
ping -n 2 127.0.0.1 >nul
goto waitloop

:notrunning
if 1==1 (
  echo.
  echo The server did not start. Port %PORT% may be used by another program.
  echo Open the "JEE 2027 server" window in the taskbar to see the error.
  pause
  exit /b 1
)

:running
echo Opening %URL%
start "" "%URL%"
echo.
echo Portal:  %URL%
echo Tests:   %URL%tests/
echo.
echo Demo logins: admin@demo.local / Admin@2027   student1@demo.local / Student@2027
echo To stop the portal, close the "JEE 2027 server" window in the taskbar.
ping -n 9 127.0.0.1 >nul
endlocal

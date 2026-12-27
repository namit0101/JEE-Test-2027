@echo off
rem ============================================================
rem  JEE Main 2027 Portal - UPDATE
rem  1) If you changed files here, asks before uploading them.
rem  2) Downloads the latest version from GitHub.
rem  GitHub: https://github.com/namit0101/JEE-Test-2027
rem ============================================================
setlocal
cd /d "%~dp0"
title JEE Main 2027 - Update

set "GIT=git"
where git >nul 2>nul
if errorlevel 1 set "GIT=C:\Program Files\Git\cmd\git.exe"
if "%GIT%"=="git" goto havegit
if exist "%GIT%" goto havegit
echo Git is not installed. Install it from https://git-scm.com/download/win
goto fail
:havegit

echo Checking GitHub for updates...
"%GIT%" fetch origin
if errorlevel 1 (
  echo Could not reach GitHub. Check the internet connection and try again.
  goto fail
)

rem --- Local changes? ---------------------------------------------------
set "CHANGED="
for /f "delims=" %%A in ('"%GIT%" status --porcelain') do set "CHANGED=1"
if not defined CHANGED goto pull

echo.
echo You have changed these files on this laptop:
"%GIT%" status --short
echo.
choice /C YN /M "Save these changes and upload them to GitHub"
if errorlevel 2 goto keeplocal

set "MSG="
set /p "MSG=Short note about the change (press Enter for a default): "
if not defined MSG set "MSG=Update from laptop"
set "MSG=%MSG:"='%"
"%GIT%" add -A
"%GIT%" commit -q -m "%MSG%"
if errorlevel 1 (
  echo Could not save the changes.
  goto fail
)

:pull
echo.
echo Downloading the latest version...
"%GIT%" pull --rebase origin main
if errorlevel 1 (
  echo.
  echo The update clashed with your own changes. Nothing was lost.
  echo Ask Claude for help, or run:  git rebase --abort
  goto fail
)

rem --- Upload anything new from this laptop ------------------------------
set "AHEAD=0"
for /f %%N in ('"%GIT%" rev-list --count origin/main..HEAD') do set "AHEAD=%%N"
if "%AHEAD%"=="0" goto done
echo.
echo Uploading %AHEAD% saved change(s) to GitHub...
"%GIT%" push origin main
if errorlevel 1 (
  echo Upload failed. If a GitHub sign-in page opened, sign in as namit0101 and run update.bat again.
  goto fail
)

:done
echo.
echo Done. This laptop and GitHub now have the same version:
"%GIT%" log -1 --format="  %%h  %%s  (%%cr)"
echo.
echo If the portal is open, refresh the browser page (F5) to see the update.
pause
exit /b 0

:keeplocal
echo Your changes were kept on this laptop only. Update stopped so nothing is overwritten.
pause
exit /b 0

:fail
pause
exit /b 1

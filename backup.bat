@echo off
rem ============================================================
rem  JEE Main 2027 Portal - BACKUP
rem  Saves a dated ZIP of the whole project (including its Git
rem  history) to the folder "JEE Exam 2027 Backups" next to it.
rem  Note: demo-mode data lives inside the browser, not in files.
rem ============================================================
setlocal
cd /d "%~dp0"
title JEE Main 2027 - Backup

for %%I in ("%~dp0.") do set "SRC=%%~fI"
for %%I in ("%~dp0..") do set "PARENT=%%~fI"
if "%PARENT:~-1%"=="\" set "PARENT=%PARENT:~0,-1%"
set "DEST=%PARENT%\JEE Exam 2027 Backups"
if not exist "%DEST%" mkdir "%DEST%"

for /f %%T in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HHmm"') do set "STAMP=%%T"
set "ZIP=%DEST%\JEE2027-backup-%STAMP%.zip"

echo Backing up:
echo   %SRC%
echo to:
echo   %ZIP%
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "Add-Type -AssemblyName System.IO.Compression.FileSystem;" ^
  "try { [IO.Compression.ZipFile]::CreateFromDirectory($env:SRC, $env:ZIP, 'Optimal', $true); exit 0 } catch { Write-Host $_.Exception.Message; exit 1 }"
if errorlevel 1 (
  echo.
  echo Backup FAILED.
  pause
  exit /b 1
)

for %%F in ("%ZIP%") do set "SIZE=%%~zF"
echo Backup done: %SIZE% bytes.
echo.
echo All backups:
dir /b /o-d "%DEST%\JEE2027-backup-*.zip"
echo.
echo To restore: right-click a ZIP, choose "Extract All", and copy the files back.
pause
endlocal

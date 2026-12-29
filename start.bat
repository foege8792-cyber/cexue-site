@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or is not on PATH.
  echo Install Node.js 20 LTS from https://nodejs.org/ and reopen this file.
  pause
  exit /b 1
)
node launch.js
if errorlevel 1 pause

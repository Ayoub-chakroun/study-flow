@echo off
title Study Flow
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Download the LTS version from https://nodejs.org, install it, then double-click this file again.
  start https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules (
  echo First start: installing what the app needs. This takes about a minute...
  call npm install
  if errorlevel 1 ( echo Install failed. See the messages above. & pause & exit /b 1 )
)
echo Starting Study Flow. Your browser will open. Keep this window open while you study.
call npm run dev -- --open
if errorlevel 1 pause

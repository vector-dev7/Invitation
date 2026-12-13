@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  start "" "%~dp0index.html"
  exit /b
)
start "Wedding invitation preview" /min node server.js
start "" "http://localhost:4173"

@echo off
rem Jarvis: cijfers ophalen (scout, zonder AI), server starten (praten via Claude Code) en het dashboard openen in Chrome.
cd /d "%~dp0.."
node jarvis\scout.mjs
start "Jarvis-server" /min node jarvis\server.mjs
timeout /t 2 /nobreak >nul
start "" chrome "http://localhost:7777" || start "" "http://localhost:7777"

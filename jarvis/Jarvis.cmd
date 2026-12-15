@echo off
rem Het dashboard en de server zijn sinds 15 dec 2026 uit (besluit eigenaar). Dit haalt alleen nog de cijfers op.
cd /d "%~dp0.."
node jarvis\scout.mjs
echo.
echo Klaar. Vraag Dave in de chat: "hoe staan we ervoor?"
pause

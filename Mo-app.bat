@echo off
rem Bam dup file nay de mo app. Giu cua so den mo trong luc dung.
cd /d "%~dp0"
where node >nul 2>nul || (echo May chua cai Node.js. Tai tai https://nodejs.org & pause & exit /b 1)
start "" cmd /c "timeout /t 1 >nul & start http://localhost:8766"
node tools\may-chu.js
pause

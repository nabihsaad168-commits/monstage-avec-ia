@echo off
title Site StageFinder
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 goto pasnode

if not exist node_modules (
  echo Premiere fois : installation en cours, patiente quelques minutes...
  call npm install
)

call npm start
pause
exit /b

:pasnode
echo.
echo Node.js n'est pas installe sur ce PC.
echo Installe-le depuis https://nodejs.org (version LTS), puis relance ce fichier.
echo.
pause

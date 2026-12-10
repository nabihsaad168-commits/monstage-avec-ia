@echo off
title Assistant StageFinder
cd /d "%~dp0server"

where node >nul 2>nul
if errorlevel 1 goto pasnode

if exist ".env" goto lancer

echo.
echo ==========================================================
echo  Premiere fois : colle ta cle Gemini ci-dessous
echo  (clic droit dans la fenetre = coller), puis appuie sur Entree.
echo  Pour creer la cle : https://aistudio.google.com/apikey
echo ==========================================================
echo.
set /p CLE=Cle Gemini : 
> .env echo GEMINI_API_KEY=%CLE%
>> .env echo GEMINI_MODEL=gemini-flash-latest
>> .env echo PORT=5001
>> .env echo ALLOWED_ORIGIN=http://localhost:3000

:lancer
echo.
echo L'assistant demarre... NE FERME PAS cette fenetre tant que tu utilises le site.
echo.
node server.js
pause
exit /b

:pasnode
echo.
echo Node.js n'est pas installe sur ce PC.
echo Installe-le depuis https://nodejs.org (version LTS), puis relance ce fichier.
echo.
pause

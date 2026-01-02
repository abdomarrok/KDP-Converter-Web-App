@echo off
:: Add Node.js to PATH for this session
set "PATH=C:\Program Files\nodejs;%PATH%"

:: Navigate to the Next.js project directory
cd /d "%~dp0storyforge-kdp"

:: Run the development server
echo Starting StoryForge KDP...
npm run dev

pause
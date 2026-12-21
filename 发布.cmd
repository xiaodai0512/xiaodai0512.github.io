@echo off
cd /d "%~dp0"
call npm.cmd run build || goto error
git add -- docs source/_posts || goto error
git diff --cached --quiet
if errorlevel 1 (
 git commit -m "Update blog posts" || goto error
)
git push origin main || goto error
echo Uploaded. Check https://xiaodai0512.github.io/ in a few minutes.
pause
exit /b 0
:error
echo Publish failed. Check the messages above.
pause
exit /b 1

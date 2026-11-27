@echo off
title Updating 3DAXIS.gr Website
color 0A
echo ====================================================
echo           3DAXIS.gr - UPDATE LIVE SITE
echo ====================================================
echo.
echo Starting automatic deployment for 3DAXIS.gr...
echo.

cd /d "C:\Users\user\Desktop\3dprinter\3daxis-v2"

echo 1. Saving new files (White theme, Pokémon products, Black cards)...
git add .

echo.
echo 2. Creating commit...
git commit -m "Update site design: White background, Pokemon products, black cards"

echo.
echo 3. Pushing to GitHub & Vercel...
git push origin master
git push

echo.
echo 4. Deploying to Vercel...
call npx vercel --prod --yes

echo.
echo ====================================================
echo     SUCCESS! 3DAXIS.gr has been updated live!
echo ====================================================
echo.
pause

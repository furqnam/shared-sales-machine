@echo off
cd /d "%~dp0"
title AI Sales Machine

:menu
cls
echo ==========================================
echo        AI SALES MACHINE - MAIN MENU
echo ==========================================
echo.
echo   OUTREACH
echo   [1] Send WhatsApp campaign
echo   [2] Send Email campaign
echo   [3] Send BOTH (WhatsApp + Email)
echo.
echo   REPLIES
echo   [4] Check Email replies
echo   [5] Check WhatsApp replies
echo.
echo   LEADS + DATA
echo   [a] Status report (all services)
echo   [b] Find verified WhatsApp numbers (web scrape)
echo   [c] Migrate old tracking into outreach-log
echo   [d] Open leads.csv
echo   [e] Open whatsapp-verified-leads.csv
echo.
echo   [0] Exit
echo.
echo ==========================================
set /p choice="Choose an option: "

if /I "%choice%"=="1" goto pick_service_wa
if /I "%choice%"=="2" goto pick_service_email
if /I "%choice%"=="3" goto pick_service_both
if /I "%choice%"=="4" goto replies_email
if /I "%choice%"=="5" goto replies_whatsapp
if /I "%choice%"=="a" goto status
if /I "%choice%"=="b" goto find_wa
if /I "%choice%"=="c" goto migrate
if /I "%choice%"=="d" goto open_leads
if /I "%choice%"=="e" goto open_wa_leads
if /I "%choice%"=="0" exit /b

echo.
echo Invalid choice.
timeout /t 2 >nul
goto menu

:pick_service_wa
set CHANNEL=whatsapp
goto pick_service

:pick_service_email
set CHANNEL=email
goto pick_service

:pick_service_both
set CHANNEL=both
goto pick_service

:pick_service
cls
echo ==========================================
echo   PICK SERVICE - %CHANNEL%
echo ==========================================
echo.
echo   [1] AI Voice Agents          (voice-agent)
echo   [2] AI Fashion Ads           (fashion-ads)
echo   [3] AI Analytics Dashboard   (analytics-dashboard)
echo   [4] Smart AI Kiosks          (ai-kiosk)
echo   [5] AI Consultation          (ai-consultation)
echo   [b] Back to main menu
echo.
set /p svcchoice="Choose service: "

set ACTIVE_SERVICE=
if /I "%svcchoice%"=="1" set ACTIVE_SERVICE=voice-agent
if /I "%svcchoice%"=="2" set ACTIVE_SERVICE=fashion-ads
if /I "%svcchoice%"=="3" set ACTIVE_SERVICE=analytics-dashboard
if /I "%svcchoice%"=="4" set ACTIVE_SERVICE=ai-kiosk
if /I "%svcchoice%"=="5" set ACTIVE_SERVICE=ai-consultation
if /I "%svcchoice%"=="b" goto menu

if "%ACTIVE_SERVICE%"=="" (
  echo Invalid choice.
  timeout /t 2 >nul
  goto pick_service
)

echo.
echo === Running %CHANNEL% campaign for: %ACTIVE_SERVICE% ===
echo.

if /I "%CHANNEL%"=="whatsapp" call npm run whatsapp
if /I "%CHANNEL%"=="email" call npm run email
if /I "%CHANNEL%"=="both" (
  echo --- WhatsApp ---
  call npm run whatsapp
  echo.
  echo --- Email ---
  call npm run email
)

set ACTIVE_SERVICE=
goto done

:replies_email
echo.
echo --- Checking Email replies ---
call npm run replies
goto done

:replies_whatsapp
echo.
echo --- WhatsApp reply checker ---
echo Not built yet. Use email replies for now.
goto done



:status
echo.
echo --- Status across all services ---
call npm run status
goto done

:find_wa
echo.
echo --- Web scraping verified WhatsApp numbers ---
set /p howmany="How many to find? (e.g., 30) "
set /p country="Country filter? (Saudi / UAE / blank for all): "
call node src/find-whatsapp-numbers.js %howmany% "%country%"
goto done

:migrate
echo.
echo --- Migrating existing send data into outreach-log.csv ---
call node src/migrate-tracking.js
goto done

:open_leads
echo.
start "" "leads.csv"
goto done

:open_wa_leads
echo.
if exist "whatsapp-verified-leads.csv" (
  start "" "whatsapp-verified-leads.csv"
) else (
  echo whatsapp-verified-leads.csv not found yet. Run option b to scrape some.
)
goto done

:done
echo.
echo Press any key to return to menu...
pause >nul
goto menu

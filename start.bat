@echo off
chcp 65001 >nul
title Al-Arqam - Local Dev Server

echo.
echo  ╔══════════════════════════════════════╗
echo  ║        Al-Arqam (الأرقم)             ║
echo  ║       Local Development Server       ║
echo  ╚══════════════════════════════════════╝
echo.

:: Check if node_modules exists
if not exist "node_modules\" (
    echo  [*] node_modules غير موجود، جاري تثبيت الحزم...
    echo.
    npm install
    if errorlevel 1 (
        echo.
        echo  [!] فشل تثبيت الحزم. تأكد من تثبيت Node.js.
        pause
        exit /b 1
    )
    echo.
)

echo  [+] جاري تشغيل السيرفر المحلي...
echo  [+] Starting local dev server...
echo.
echo  ► الموقع متاح على: http://localhost:5173
echo  ► Site available at: http://localhost:5173
echo.
echo  اضغط Ctrl+C لإيقاف السيرفر
echo  Press Ctrl+C to stop the server
echo  ─────────────────────────────────────────
echo.

npm run dev

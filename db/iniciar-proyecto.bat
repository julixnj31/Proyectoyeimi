@echo off
title Proyecto - Iniciar todo (MySQL 3307 + Aplicacion)
cd /d "%~dp0.."
echo ============================================
echo  Sistema de Seguridad Informatica
echo ============================================
echo.

echo [1/2] Iniciando MySQL del proyecto (puerto 3307)...
start "MySQL Proyecto 3307" "%~dp0iniciar-db.bat"

echo Esperando a que MySQL este listo...
set MYSQLBIN=C:\Program Files\MySQL\MySQL Server 8.0\bin
for /l %%i in (1,1,30) do (
    "%MYSQLBIN%\mysqladmin.exe" -h 127.0.0.1 -P 3307 -u root --protocol=tcp ping >nul 2>&1
    if not errorlevel 1 goto dbok
    timeout /t 1 /nobreak >nul
)
echo ERROR: MySQL del proyecto no respondio en el puerto 3307.
pause
exit /b 1

:dbok
echo MySQL listo en 127.0.0.1:3307.
echo.

echo [2/2] Iniciando Node.js (puerto 8080)...
call npm run dev

pause

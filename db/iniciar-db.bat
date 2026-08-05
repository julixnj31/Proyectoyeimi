@echo off
title MySQL - Base de datos del Proyecto (puerto 3307)
cd /d "%~dp0"
set MYSQLBIN=C:\Program Files\MySQL\MySQL Server 8.0\bin
set DATADIR=%~dp0mysql-data
if not exist "%DATADIR%" (
    echo ERROR: no existe la carpeta de datos %DATADIR%
    pause
    exit /b 1
)
echo Iniciando MySQL de la base de datos del proyecto en el puerto 3307...
echo Deja esta ventana abierta mientras usas la aplicacion.
"%MYSQLBIN%\mysqld.exe" --datadir="%DATADIR%" --port=3307 --bind-address=127.0.0.1 --mysqlx=OFF --log-error="%~dp0mysql-3307.log" --pid-file="%~dp0mysql-3307.pid"
pause

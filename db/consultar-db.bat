@echo off
title Consulta a la base del proyecto (MySQL puerto 3307)
cd /d "%~dp0"
set MYSQLBIN=C:\Program Files\MySQL\MySQL Server 8.0\bin
"%MYSQLBIN%\mysql.exe" -h 127.0.0.1 -P 3307 -u root --protocol=tcp seguridad_informatica

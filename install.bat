@echo off
chcp 65001 >nul
echo ==============================================
echo   Calculadora 3D — Instalador (CMD)
echo ==============================================
echo.
echo Executando instalador do PowerShell...
powershell -NoProfile -ExecutionPolicy Bypass -Command "& { .\install.ps1 }"
echo.
echo Pressione qualquer tecla para sair.
pause >nul

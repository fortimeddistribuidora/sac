@echo off
title SAC FORTIMED - Sistema
color 0A

echo.
echo ========================================
echo    SAC FORTIMED - Iniciando Sistema
echo ========================================
echo.

cd /d C:\Users\monteiro\Desktop\sac-fortimed

echo [1/2] Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Node.js nao encontrado!
    echo Instale em: https://nodejs.org
    pause
    exit
)

echo [2/2] Iniciando sistema na porta 4100...
echo.
echo ========================================
echo   Sistema rodando em:
echo   http://localhost:4100
echo ========================================
echo.
echo Mantenha esta janela aberta!
echo Pressione Ctrl+C para parar
echo.

npm start

pause

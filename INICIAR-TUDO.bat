@echo off
title SAC FORTIMED - Iniciar Tudo
color 0E

echo.
echo ========================================
echo    SAC FORTIMED - Sistema Completo
echo ========================================
echo.
echo Este script vai abrir 2 janelas:
echo.
echo [1] Sistema Fortimed (porta 4100)
echo [2] Cloudflare Tunnel (URL publica)
echo.
echo Pressione qualquer tecla para continuar...
pause >nul

echo.
echo [1/2] Abrindo Sistema Fortimed...
start "" "%~dp0INICIAR-SISTEMA.bat"

timeout /t 5 /nobreak >nul

echo [2/2] Abrindo Cloudflare Tunnel...
start "" "%~dp0INICIAR-CLOUDFLARE.bat"

echo.
echo ========================================
echo   TUDO INICIADO!
echo ========================================
echo.
echo Aguarde alguns segundos...
echo.
echo [X] Sistema: http://localhost:4100
echo [X] Cloudflare: URL aparecera na janela azul
echo.
echo IMPORTANTE:
echo - Nao feche as janelas abertas!
echo - Copie a URL da janela azul
echo - Compartilhe com sua equipe
echo.
echo Esta janela pode ser fechada.
echo.
pause

@echo off
title SAC FORTIMED - Cloudflare Tunnel
color 0B

echo.
echo ========================================
echo   SAC FORTIMED - Cloudflare Tunnel
echo ========================================
echo.

echo [1/2] Verificando cloudflared...
cloudflared --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: cloudflared nao encontrado!
    echo.
    echo Instale seguindo o guia CLOUDFLARE-GUIA.md
    echo Ou baixe em: https://github.com/cloudflare/cloudflared/releases
    echo.
    pause
    exit
)

echo [2/2] Criando tunnel publico...
echo.
echo ========================================
echo   Aguarde a URL aparecer abaixo...
echo ========================================
echo.
echo IMPORTANTE: 
echo - Copie a URL que aparecer
echo - Compartilhe com sua equipe
echo - Mantenha esta janela aberta!
echo.
echo Pressione Ctrl+C para parar
echo.

cloudflared tunnel --url http://localhost:4100

pause

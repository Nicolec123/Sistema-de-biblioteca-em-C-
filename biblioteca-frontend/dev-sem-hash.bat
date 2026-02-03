@echo off
REM Copia o projeto para C:\dev\biblioteca-frontend (caminho SEM #) e roda o Vite la.
REM Voce continua editando os arquivos na pasta original; o script sincroniza ao rodar.

set "ORIGEM=%~dp0"
set "ORIGEM=%ORIGEM:~0,-1%"
set "DEST=C:\dev\biblioteca-frontend"

if not exist "C:\dev" mkdir "C:\dev"
REM Remove junction antiga (se existir) para usar copia real
if exist "%DEST%" rmdir "%DEST%" 2>nul

echo Sincronizando para %DEST% ...
robocopy "%ORIGEM%" "%DEST%" /E /XD node_modules dist .git /NFL /NDL /NJH /NJS /R:1 /W:1 >nul 2>&1
if errorlevel 8 (
  echo Erro ao copiar. Verifique se a pasta de destino nao esta em uso.
  pause
  exit /b 1
)

cd /d "%DEST%"
if not exist "node_modules" (
  echo Instalando dependencias na primeira execucao...
  call npm install
)
echo.
echo Rodando Vite em %DEST% (caminho sem #)...
echo Abra http://localhost:3000
echo.
call npm run dev
pause

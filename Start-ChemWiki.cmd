@echo off
setlocal EnableExtensions
cd /d "%~dp0"

if "%PORT%"=="" if exist ".env" (
  for /f "usebackq tokens=1,* delims==" %%A in (".env") do (
    if /i "%%A"=="PORT" if not "%%B"=="" set "PORT=%%B"
  )
)
if "%PORT%"=="" set "PORT=4630"

where.exe node.exe >nul 2>&1 || goto :no_node
where.exe npm.cmd >nul 2>&1 || goto :no_node
node -e "const [m,n]=process.versions.node.split('.').map(Number);process.exit((m===22 && n>=12) || m>=23 ? 0 : 1)"
if errorlevel 1 goto :no_node

set "PY_BIN=%CHEMWIKI_PYTHON%"
if "%PY_BIN%"=="" set "PY_BIN=python"
where.exe "%PY_BIN%" >nul 2>&1 || goto :no_python
"%PY_BIN%" -c "import sys, rdkit, fitz; sys.exit(0 if sys.version_info >= (3, 10) else 1)" >nul 2>&1
if errorlevel 1 goto :no_python

if not exist "node_modules\markdown-it" (
  echo Installing Node dependencies...
  if exist "package-lock.json" (
    call npm.cmd ci --no-audit --no-fund
  ) else (
    call npm.cmd install --no-audit --no-fund
  )
  if errorlevel 1 goto :failed
)

if not exist "data\molecules.sqlite3" goto :missing_data
if not exist "data\research-lab\desk8.sqlite3" goto :missing_data
if not exist "content\page" goto :missing_data

echo Starting Veronica WIKI ^(Chem^)...
echo   http://127.0.0.1:%PORT%/
echo Press Ctrl+C in this window to stop.
node --disable-warning=ExperimentalWarning src/server.js
if errorlevel 1 goto :failed
exit /b 0

:no_node
echo Error: Node.js 22.12+ (or 24 LTS) with npm is required.
goto :failed

:no_python
echo Error: Python 3.10+ with rdkit and pymupdf (fitz) is required.
goto :failed

:missing_data
echo Error: Required copied data is missing (data\molecules.sqlite3, data\research-lab\desk8.sqlite3, or content\page).
echo Run the verified release installer first:
echo   python scripts\restore.py
goto :failed

:failed
pause
exit /b 1

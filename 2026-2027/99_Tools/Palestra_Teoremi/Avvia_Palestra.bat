@echo off
cd /d "%~dp0"
echo Palestra dei Teoremi su http://localhost:8000  (solo da questo computer; chiudi la finestra per fermare)
start "" http://localhost:8000/index.html
where python >nul 2>nul && (python -m http.server 8000 --bind 127.0.0.1 & goto :eof)
where py >nul 2>nul && (py -m http.server 8000 --bind 127.0.0.1 & goto :eof)
echo Python non trovato: apri index.html con doppio clic oppure installa Python da python.org
pause

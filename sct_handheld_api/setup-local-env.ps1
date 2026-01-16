# Script to setup .env for local MySQL
$envContent = @"
DB_SERVER_IP=127.0.0.1
DB_PORT=3307
USER_NAME=root
PASSWORD=
DATABASE=sscanner_db
NEXT_PORT=3400
NEXT_URL_ENDPOINT=
"@

$envContent | Out-File -FilePath ".env" -Encoding utf8 -Force

Write-Host "✅ .env file has been updated to use LOCAL MySQL" -ForegroundColor Green
Write-Host ""
Write-Host "Configuration:" -ForegroundColor Cyan
Write-Host "  DB_SERVER_IP: 127.0.0.1" 
Write-Host "  DB_PORT: 3307"
Write-Host "  USER_NAME: root"
Write-Host "  PASSWORD: (empty)"
Write-Host "  DATABASE: sscanner_db"
Write-Host ""
Write-Host "Testing connection..." -ForegroundColor Yellow

node check-db.js

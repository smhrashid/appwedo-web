@echo off
rem Asks for the FTP password in a Windows password box, tests the connection,
rem and uploads the build in dist. The password is not saved or shown anywhere.
rem The other settings come from .env.deploy.
cd /d "%~dp0..\.."
powershell -NoProfile -Command "$c = Get-Credential -UserName 'FTP password' -Message 'Type the FTP password for the website, then press OK.'; if (-not $c -or $c.Password.Length -eq 0) { Write-Host 'No password was entered. Nothing was uploaded.'; exit 1 }; $env:FTP_PASSWORD = $c.GetNetworkCredential().Password; node --env-file=.env.deploy scripts/deploy/cli.mjs check; if ($LASTEXITCODE -ne 0) { exit 1 }; node --env-file=.env.deploy scripts/deploy/cli.mjs deploy; exit $LASTEXITCODE"
if errorlevel 1 (echo UPLOAD NOT FINISHED) else (echo UPLOAD FINISHED)

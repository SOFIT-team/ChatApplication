Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function Copy-IfMissing {
    param(
        [Parameter(Mandatory = $true)]
        [string]$SourcePath,
        [Parameter(Mandatory = $true)]
        [string]$TargetPath
    )

    if (Test-Path -LiteralPath $TargetPath) {
        Write-Host "Exists: $TargetPath"
        return
    }

    if (-not (Test-Path -LiteralPath $SourcePath)) {
        Write-Host "Skip: source not found -> $SourcePath"
        return
    }

    Copy-Item -LiteralPath $SourcePath -Destination $TargetPath
    Write-Host "Created: $TargetPath"
}

$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $RepoRoot

Write-Host ""
Write-Host "Installing root dependencies..."
npm install

Write-Host ""
Write-Host "Installing server dependencies..."
npm --prefix server install

Write-Host ""
Write-Host "Preparing env files..."
Copy-IfMissing -SourcePath (Join-Path $RepoRoot ".env.example") -TargetPath (Join-Path $RepoRoot ".env")
Copy-IfMissing -SourcePath (Join-Path $RepoRoot "server\.env.example") -TargetPath (Join-Path $RepoRoot "server\.env")

Write-Host ""
Write-Host "Setup complete."
Write-Host "Next:"
Write-Host "1) Update server/.env (DATABASE_URL and JWT_SECRET)"
Write-Host "2) Run: npm run dev"

# 1-Click Deployment Script for Uanify GitHub Organization + GitHub Pages
# Creates and deploys both Uanify/propuesta-indy-hoods and Uanify/indy-hoods-platform

$ErrorActionPreference = "Stop"

Write-Host "1/4 Deploying Uanify/propuesta-indy-hoods..." -ForegroundColor Cyan
Set-Location "E:\Business\Projects\propuesta-indy-hoods"
$repo1Exists = gh repo view Uanify/propuesta-indy-hoods 2>$null
if (-not $?) {
  gh repo create Uanify/propuesta-indy-hoods --public --source=. --remote=origin --push
} else {
  git push -u origin main --force
}

Write-Host "2/4 Enabling GitHub Pages (root /) on Uanify/propuesta-indy-hoods..." -ForegroundColor Cyan
gh api --method POST repos/Uanify/propuesta-indy-hoods/pages -f "source[branch]=main" -f "source[path]=/" 2>$null
if (-not $?) {
  gh api --method PUT repos/Uanify/propuesta-indy-hoods/pages -f "source[branch]=main" -f "source[path]=/"
}

Write-Host "3/4 Deploying Uanify/indy-hoods-platform..." -ForegroundColor Cyan
Set-Location "E:\Business\Projects\indy-hoods-platform"
$repo2Exists = gh repo view Uanify/indy-hoods-platform 2>$null
if (-not $?) {
  gh repo create Uanify/indy-hoods-platform --public --source=. --remote=origin --push
} else {
  git push -u origin main --force
}

Write-Host "4/4 Enabling GitHub Pages (/docs) on Uanify/indy-hoods-platform..." -ForegroundColor Cyan
gh api --method POST repos/Uanify/indy-hoods-platform/pages -f "source[branch]=main" -f "source[path]=/docs" 2>$null
if (-not $?) {
  gh api --method PUT repos/Uanify/indy-hoods-platform/pages -f "source[branch]=main" -f "source[path]=/docs"
}

Write-Host "`nDONE! Live URLs (ready in ~45-60 seconds):" -ForegroundColor Green
Write-Host "Proposal Deck:  https://uanify.github.io/propuesta-indy-hoods/" -ForegroundColor Yellow
Write-Host "Live Prototype: https://uanify.github.io/indy-hoods-platform/" -ForegroundColor Yellow
Write-Host "Private Admin:  https://uanify.github.io/indy-hoods-platform/#/admin" -ForegroundColor Yellow

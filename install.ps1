# =============================================================================
# install.ps1 — Instalação da Calculadora 3D (Preço de Impressão FDM)
# Repositório: https://github.com/ladislaufilipem-bot/calculadora-3d
# =============================================================================

param(
  [string]$Destino = "$env:LOCALAPPDATA\Calculadora3D",
  [string]$Usuario = "ladislaufilipem-bot",
  [string]$Repo = "calculadora-3d",
  [string]$Branch = "main"
)

$ErrorActionPreference = "Stop"

Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "  Calculadora 3D — Instalador" -ForegroundColor Cyan
Write-Host "==============================================" -ForegroundColor Cyan

$rawBase = "https://raw.githubusercontent.com/$Usuario/$Repo/$Branch"

$htmlUrl = "$rawBase/Calculadora%203D.html"
$icoUrl  = "$rawBase/calculadora3d.ico"

$htmlNome = "Calculadora 3D.html"
$icoNome  = "calculadora3d.ico"

# 1. Cria pasta de destino
if (!(Test-Path $Destino)) {
  New-Item -ItemType Directory -Path $Destino -Force | Out-Null
  Write-Host "Pasta criada: $Destino" -ForegroundColor Green
} else {
  Write-Host "Pasta já existe: $Destino" -ForegroundColor Yellow
}

$destHtml = Join-Path $Destino $htmlNome
$destIco  = Join-Path $Destino $icoNome

# 2. Baixa os arquivos
try {
  Write-Host "Baixando $htmlNome ..." -ForegroundColor Gray
  Invoke-WebRequest -Uri $htmlUrl -OutFile $destHtml -ErrorAction Stop
  Write-Host "OK: $htmlNome" -ForegroundColor Green
} catch {
  Write-Error "Falha ao baixar ${htmlNome}: $($_.Exception.Message)"
}

try {
  Write-Host "Baixando $icoNome ..." -ForegroundColor Gray
  Invoke-WebRequest -Uri $icoUrl -OutFile $destIco -ErrorAction Stop
  Write-Host "OK: $icoNome" -ForegroundColor Green
} catch {
  Write-Error "Falha ao baixar ${icoNome}: $($_.Exception.Message)"
}

# 3. Cria atalho na área de trabalho com ícone
$desktop = [Environment]::GetFolderPath("Desktop")
$atalho  = Join-Path $desktop "Calculadora 3D.lnk"

$ws = New-Object -ComObject WScript.Shell
$atalhoObj = $ws.CreateShortcut($atalho)
$atalhoObj.TargetPath = $destHtml
$atalhoObj.Description = "Calculadora 3D - Preço de Impressão FDM"
$atalhoObj.IconLocation = "$destIco, 0"
$atalhoObj.WorkingDirectory = $Destino
$atalhoObj.Save()

if (Test-Path $atalho) {
  Write-Host "Atalho criado na área de trabalho: $atalho" -ForegroundColor Green
} else {
  Write-Error "Não foi possível criar o atalho."
}

Write-Host ""
Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "  Instalação concluída!" -ForegroundColor Green
Write-Host "  Dê duplo-clique no ícone 'Calculadora 3D'" -ForegroundColor Green
Write-Host "  na sua área de trabalho para abrir." -ForegroundColor Green
Write-Host "==============================================" -ForegroundColor Cyan

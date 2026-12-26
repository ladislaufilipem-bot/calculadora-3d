# Calculadora 3D — Preço de Impressão FDM

Calculadora de preço de venda para peças impressas em 3D (FDM).
Calcula material, energia elétrica, desgaste da máquina, mão de obra, falhas, markup/margem e impostos.

## Instalação rápida (PowerShell)

Abra o PowerShell e cole:

```powershell
iwr -useb https://raw.githubusercontent.com/ladislaufilipem-bot/calculadora-3d/main/install.ps1 | iex
```

Isso baixa a calculadora para `%LOCALAPPDATA%\Calculadora3D\` e cria um ícone na sua área de trabalho.

## Instalação rápida (CMD)

Abra o Prompt de Comando e cole:

```cmd
powershell -Command "iwr -useb https://raw.githubusercontent.com/ladislaufilipem-bot/calculadora-3d/main/install.ps1 | iex"
```

## Uso

1. Dê **duplo-clique no ícone "Calculadora 3D"** na área de trabalho.
2. Preencha os campos e clique em **Calcular**.
3. O resultado aparece em reais (R$) com custo total, preço sugerido e preço com imposto.

## Arquivos do repositório

| Arquivo | Função |
|---------|--------|
| `Calculadora 3D.html` | Aplicação (abre em qualquer navegador) |
| `calculadora3d.ico` | Ícone personalizado |
| `install.ps1` | Instalador PowerShell |
| `install.bat` | Instalador CMD |
| `teste/calculadora.js` | Testes unitários (roda com Node.js) |

## Testes

Se tiver o [Node.js](https://nodejs.org/) instalado:

```bash
node teste\calculadora.js
```

## Licença

[MIT](LICENSE)

# Design Tokens — Indy Hoods, LLC (`indy-hoods-platform`)

Definición oficial basada en la identidad real de **Indy Hoods** (Indianápolis, IN) siguiendo la skill `02-ui-ux-anti-slop`.

## 1. Paleta con Intención
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--indy-canvas` | `#ffffff` | Fondo principal de lectura pública |
| `--indy-surface` | `#f4f5f7` | Fondo de secciones alternas y workspace `/admin` |
| `--indy-obsidian` | `#0c0c0e` | Headers, héroes industriales, footer y rail de `/admin` |
| `--indy-ink` | `#121316` | Tinta primaria (contraste WCAG AA+ sobre blanco) |
| `--indy-muted` | `#52525b` | Texto secundario y metadatos |
| `--indy-border` | `#e4e4e7` | Bordes sutiles de tarjetas y tablas |
| `--indy-red` | `#ec2637` | **Acento primario de marca** (CTAs principales, marca) |
| `--indy-red-dark` | `#c81928` | Estado hover / activo del acento primario |
| `--indy-amber` | `#f28d35` | Acento secundario de advertencia / destacado técnico |
| `--indy-success` | `#15803d` | Estado aprobado, en stock, inspección garantizada |
| `--indy-danger` | `#be123c` | Eliminaciones, alertas críticas |

## 2. Tipografía (Máximo 2 Familias + Mono)
- **Títulos / Display:** `Saira` (600–800)
- **Cuerpo / UI:** `Barlow` (400–700)
- **Códigos / SKUs / Métricas / CFM:** `JetBrains Mono` (400–600)

## 3. Accesibilidad y Movimiento
- Contraste mínimo **WCAG AA (4.5:1)** en texto normal.
- Anillo de foco visible (`:focus-visible`) para navegación por teclado.
- Respeto estricto a `prefers-reduced-motion: reduce`.
- Cierre de modales y drawers con tecla `Esc`.

# Registro de Decisiones Arquitectónicas (`DECISIONS_ADR.md`)

Registra aquí en formato breve cualquier decisión estructural, elección de stack o workaround crítico que futuros desarrolladores o agentes **no deban revertir por accidente**.

---

## ADR-001 · Estructura Base ICM + Skills Agnósticas de IDE
- **Contexto:** El equipo colabora usando distintos agentes e IDEs (Claude Code, VS Code/Cline, Cursor, Codex, Antigravity) en proyectos cuya topología varía (webs, móviles o ecosistemas mixtos).
- **Decisión:** Usar el sistema de archivos como arquitectura (*ICM: Catalog, Sequence, Shelf*) con `AGENTS.md` como catálogo ligero y skills modulares bajo demanda en `.agents/skills/`.
- **Consecuencia:** Cero dependencia de un solo proveedor de IA y mantenimiento limpio de la ventana de contexto.

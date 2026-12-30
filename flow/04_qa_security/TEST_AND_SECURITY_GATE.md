# Matriz de QA & Compuerta de Seguridad (`TEST_AND_SECURITY_GATE.md`)

## 1. Verificación Técnica Automatizada
- [ ] `typecheck` y `lint` en `0` errores en todas las superficies de `apps/`.
- [ ] `build` de producción exitoso.
- [ ] Suite de pruebas unitarias / integración en verde.

## 2. Auditoría de Seguridad (OWASP & RLS)
- [ ] Ningún secreto, `.env*`, `.jks` ni `.p12` rastreado en Git (`git status` / CI gate).
- [ ] Todas las tablas tienen RLS o middleware AuthZ probado con usuario sin permisos (acceso cruzado bloqueado).
- [ ] Inputs validados en servidor (montos, longitudes, tipos MIME, parámetros SQL).

## 3. Casos Borde y UX Probados
- [ ] Estados `loading`, `empty`, `error` y `success` verificados en vistas principales.
- [ ] Protección contra doble clic/tap en formularios de creación y pago.
- [ ] Responsive (`360px`, `768px`, `1280px+`) y safe-areas/teclado en móvil verificados.

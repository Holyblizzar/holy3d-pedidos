# Holy3D Pedidos

Programa de escritorio para seguir pedidos, clientes, gastos y rendimiento de Holy3D.
Los datos se guardan en una planilla de Google propia (Apps Script); este repositorio
tiene solo el código, sin datos ni claves.

## Publicar una versión nueva

1. Cambiar `version` en `package.json` (por ejemplo, 1.0.1).
2. Subir el cambio a main.
3. GitHub Actions arma el instalador de Windows y lo publica en Releases.
   Los programas ya instalados se actualizan solos.

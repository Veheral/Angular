# Registro de lecturas

Aplicación pequeña en **Angular 18** para llevar la cuenta de los libros que lees: añadir títulos,
registrar por qué página vas y ver cuántos has terminado.

Está pensada como proyecto de ejemplo para publicar en un repositorio: código corto, sin
dependencias extra y con las prácticas actuales de Angular.

## Qué incluye

- Componentes **standalone** (sin `NgModule`).
- Estado con **signals** (`signal`, `computed`, `effect`) en un servicio inyectable.
- Nuevo control de flujo en plantillas (`@if`, `@for`).
- Rutas con **carga diferida** (`loadComponent`).
- `input.required()` y `output()` para la comunicación entre componentes.
- Persistencia en `localStorage`.
- Tests con Jasmine + Karma y un workflow de GitHub Actions.

## Requisitos

- Node.js 18.19 o superior
- npm 10 o superior

## Puesta en marcha

```bash
npm install
npm start
```

La aplicación queda en <http://localhost:4200/>.

## Comandos

| Comando            | Qué hace                                     |
| ------------------ | -------------------------------------------- |
| `npm start`        | Servidor de desarrollo con recarga en caliente |
| `npm run build`    | Compila para producción en `dist/`             |
| `npm test`         | Tests en modo interactivo                      |
| `npm run test:ci`  | Tests una sola vez, en Chrome headless         |

## Estructura

```
src/
├── app/
│   ├── components/tarjeta-libro/   Tarjeta de un libro con su progreso
│   ├── models/libro.ts             Tipos e interfaces del dominio
│   ├── pages/
│   │   ├── lecturas/               Página principal
│   │   └── acerca/                 Página informativa
│   ├── services/biblioteca.service.ts   Estado con signals + persistencia
│   ├── app.component.*             Layout, cabecera y navegación
│   ├── app.config.ts               Providers de la aplicación
│   └── app.routes.ts               Definición de rutas
├── index.html
├── main.ts
└── styles.css                      Tokens de diseño y estilos globales
```

## Publicar en GitHub

```bash
git init
git add .
git commit -m "Primer commit: registro de lecturas en Angular"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/lecturas-app.git
git push -u origin main
```

El workflow de `.github/workflows/ci.yml` ejecuta los tests y la compilación en cada push a `main`
y en cada pull request.

## Licencia

MIT. Ver [LICENSE](LICENSE).

# Game Library

Catálogo de videojuegos con sistema de favoritos. Proyecto de práctica con **TypeScript**, **Vite** y la API de **localStorage** del navegador.

## Tecnologías

- [Vite](https://vite.dev/) — bundler y servidor de desarrollo
- TypeScript — tipado estático
- localStorage — persistencia de datos en el navegador (sin backend)

## Estructura del proyecto

```
src/
├── data/
│   └── data.ts           # Array estático con los juegos
├── pages/
│   └── store/
│       ├── home/
│       │   ├── home.html # Catálogo principal
│       │   └── home.ts   # Lógica: render, búsqueda, favoritos
│       └── favorites/
│           ├── favorites.html  # Lista de favoritos
│           └── favorites.ts   # Lógica: render y quitar favoritos
├── types/
│   └── game.ts           # Interface IGame
├── utils/
│   └── localStorage.ts   # Helpers para leer/escribir favoritos
└── style.css
```

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- [pnpm](https://pnpm.io/) (recomendado) — o npm / yarn

## Instalación

```bash
pnpm install
```

## Levantar el servidor de desarrollo

```bash
pnpm dev
```

Abre el navegador en `http://localhost:5173`. La app redirige automáticamente al catálogo.

## Build para producción

```bash
pnpm build
```

Los archivos compilados quedan en la carpeta `dist/`.

## Preview del build

```bash
pnpm preview
```

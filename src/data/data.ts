// ============================================================
// DATOS — src/data/data.ts
// ============================================================
// Este archivo centraliza todos los datos de la aplicación.
// En un proyecto real estos datos vendrían de una API o base de
// datos; acá los "hardcodeamos" para simplificar.
// ============================================================

// Importamos la interface IGame para que TypeScript pueda
// validar que cada objeto del array tenga exactamente las
// propiedades correctas con sus tipos correspondientes.
import type { IGame } from "../types/game";

// Constante exportada: el "export" permite que otros archivos
// puedan importar y usar esta lista de juegos.
// IGame[] significa "array de objetos que cumplan la interfaz IGame".
// Al usar la constante en MAYÚSCULAS indicamos que nunca cambia
// (convención para valores constantes / estáticos).
export const GAMES: IGame[] = [
  {
    id: 1,
    titulo: "The Legend of Zelda: Breath of the Wild",
    categoria: "Aventura",
    anio: 2017,
    descripcion:
      "Explorá un mundo abierto lleno de secretos y puzzles para salvar Hyrule.",
    imagen:
      "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg",
    plataforma: "Nintendo Switch",
  },
  {
    id: 2,
    titulo: "Elden Ring",
    categoria: "RPG",
    anio: 2022,
    descripcion:
      "Un RPG de acción en un vasto mundo oscuro creado por FromSoftware.",
    imagen:
      "https://upload.wikimedia.org/wikipedia/en/b/b9/Elden_Ring_Box_art.jpg",
    plataforma: "PC",
  },
  {
    id: 3,
    titulo: "Resident Evil Village",
    categoria: "Terror",
    anio: 2021,
    descripcion:
      "Ethan Winters llega a un misterioso pueblo europeo en busca de su hija.",
    imagen:
      "https://static.wikia.nocookie.net/residentevil/images/c/ca/RE_Village_PS5.png/revision/latest?cb=20210128144751&path-prefix=es",
    plataforma: "PlayStation 5",
  },
  {
    id: 4,
    titulo: "God of War Ragnarök",
    categoria: "Acción",
    anio: 2022,
    descripcion: "Kratos y Atreus enfrentan el fin del mundo nórdico juntos.",
    imagen:
      "https://upload.wikimedia.org/wikipedia/en/e/ee/God_of_War_Ragnar%C3%B6k_cover.jpg",
    plataforma: "PlayStation 5",
  },
  {
    id: 5,
    titulo: "FIFA 23",
    categoria: "Deportes",
    anio: 2022,
    descripcion:
      "La última entrega de la saga FIFA con el mejor fútbol virtual.",
    imagen:
      "https://i.blogs.es/5a69d6/fifa-23-playstation-xbox-switch-pc-stadia/1366_2000.webp",
    plataforma: "PC",
  },
  {
    id: 6,
    titulo: "Hollow Knight",
    categoria: "Aventura",
    anio: 2017,
    descripcion:
      "Explorá las profundidades de Hallownest, un reino caído habitado por insectos.",
    imagen:
      "https://upload.wikimedia.org/wikipedia/en/d/de/Hollow_Knight_2026_cover_art.jpg",
    plataforma: "PC",
  },
  {
    id: 7,
    titulo: "Civilization VI",
    categoria: "Estrategia",
    anio: 2016,
    descripcion: "Construí una civilización desde cero hasta la era espacial.",
    imagen:
      "https://upload.wikimedia.org/wikipedia/en/3/3b/Civilization_VI_cover_art.jpg",
    plataforma: "PC",
  },
  {
    id: 8,
    titulo: "Hades",
    categoria: "Acción",
    anio: 2020,
    descripcion:
      "Intentá escapar del inframundo griego en este roguelike narrativo.",
    imagen:
      "https://upload.wikimedia.org/wikipedia/en/c/cc/Hades_cover_art.jpg",
    plataforma: "PC",
  },
  {
    id: 9,
    titulo: "The Witcher 3: Wild Hunt",
    categoria: "RPG",
    anio: 2015,
    descripcion:
      "Geralt de Rivia busca a su hija adoptiva en un mundo abierto.",
    imagen:
      "https://upload.wikimedia.org/wikipedia/en/0/0c/Witcher_3_cover_art.jpg",
    plataforma: "PC",
  },
  {
    id: 10,
    titulo: "Alien: Isolation",
    categoria: "Terror",
    anio: 2014,
    descripcion:
      "Sobreviví en una estación espacial mientras un xenomorfo te acecha.",
    imagen:
      "https://upload.wikimedia.org/wikipedia/commons/d/d5/H.R._Giger%E2%80%99s_Xenomorph_%28Ank_Kumar_%29_04.jpg",
    plataforma: "PC",
  },
  {
    id: 11,
    titulo: "Mario Kart 8 Deluxe",
    categoria: "Deportes",
    anio: 2017,
    descripcion:
      "El juego de karting más vendido con 48 pistas y multijugador local.",
    imagen:
      "https://m.media-amazon.com/images/I/81U9XosokLL._AC_SY300_SX300_QL70_FMwebp_.jpg",
    plataforma: "Nintendo Switch",
  },
];

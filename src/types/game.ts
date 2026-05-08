// ============================================================
// INTERFACES — src/types/game.ts
// ============================================================
// Una "interface" en TypeScript define la "forma" que debe tener
// un objeto: qué propiedades tiene y de qué tipo es cada una.
// Si algún objeto no cumple esta forma, TypeScript lanza un error
// en tiempo de compilación (¡antes de ejecutar el código!).
// ============================================================

// La "I" al inicio del nombre es una convención para indicar que
// es una Interface (IGame = Interface Game).
export interface IGame {
  id: number;        // Identificador único del juego (ej: 1, 2, 3...)
  titulo: string;    // Nombre del juego
  categoria: string; // Género del juego (Aventura, RPG, Terror, etc.)
  anio: number;      // Año de lanzamiento
  descripcion: string; // Breve descripción del juego
  imagen: string;    // URL de la imagen de portada
  plataforma: string; // Plataforma en la que está disponible
}

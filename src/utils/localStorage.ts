// ============================================================
// UTILIDADES DE LOCALSTORAGE — src/utils/localStorage.ts
// ============================================================
// localStorage es una API del navegador que permite guardar datos
// de forma persistente en el dispositivo del usuario.
// Los datos sobreviven al cerrar la pestaña o el navegador.
// Solo admite strings, por eso usamos JSON.stringify / JSON.parse
// para convertir arrays/objetos a texto y viceversa.
// ============================================================

// Importamos el tipo IGame para tipar correctamente los arrays
// que devuelven y reciben las funciones de este módulo.
import type { IGame } from "../types/game";

// Clave (key) con la que se guardan los favoritos en localStorage.
// Centralizarla en una constante evita errores de tipeo en el resto
// del código: si hay que cambiarla, solo se modifica acá.
const STORAGE_KEY = "favoritos";

// ------------------------------------------------------------
// getFavoritos
// ------------------------------------------------------------
// Lee los favoritos guardados en localStorage y los devuelve
// como un array de IGame.
// Si todavía no existe nada guardado (data === null), devuelve
// un array vacío [] para evitar errores al intentar recorrerlo.
export const getFavoritos = (): IGame[] => {
  const data = localStorage.getItem(STORAGE_KEY); // Obtenemos el string guardado
  return data ? JSON.parse(data) : []; // Convertimos el string a array, o devolvemos []
};

// ------------------------------------------------------------
// guardarFavoritos
// ------------------------------------------------------------
// Recibe el array completo de favoritos y lo sobreescribe en
// localStorage. Usamos JSON.stringify para convertir el array
// a un string que localStorage pueda almacenar.
// El tipo de retorno "void" indica que la función no devuelve nada.
export const guardarFavoritos = (favoritos: IGame[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos));
};

// ------------------------------------------------------------
// quitarFavorito
// ------------------------------------------------------------
// Recibe el id del juego a eliminar, filtra la lista de favoritos
// quitando ese juego y guarda el resultado actualizado.
// Array.filter() NO modifica el array original; crea uno nuevo
// solo con los elementos que pasen la condición.
export const quitarFavorito = (id: number): void => {
  // Mantenemos todos los juegos EXCEPTO el que tenga el id recibido
  const favoritos = getFavoritos().filter((g) => g.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos));
};

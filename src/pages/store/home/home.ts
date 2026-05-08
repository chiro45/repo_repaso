// ============================================================
// PÁGINA PRINCIPAL — src/pages/store/home/home.ts
// ============================================================
// Este archivo maneja toda la lógica de la pantalla de inicio:
//   • Mostrar el catálogo de juegos como tarjetas (cards)
//   • Filtrar juegos por nombre mediante el buscador
//   • Agregar / quitar juegos de favoritos
//   • Actualizar el contador de favoritos en el header
// ============================================================

// Importamos el tipo IGame para poder tipar los parámetros de función
import type { IGame } from "../../../types/game";
// Importamos la lista de juegos desde el módulo de datos
import { GAMES } from "../../../data/data";
// Importamos las utilidades para leer y escribir en localStorage
import { getFavoritos, guardarFavoritos } from "../../../utils/localStorage";

// ------------------------------------------------------------
// esFavorito
// ------------------------------------------------------------
// Recibe el id de un juego y devuelve true si ya está en favoritos,
// false si no. Se usa para saber qué estilo mostrar en el botón.
// Array.some() devuelve true en cuanto encuentra UN elemento que
// cumpla la condición, sin recorrer el resto del array.
const esFavorito = (id: number): boolean =>
  getFavoritos().some((g) => g.id === id);

// ------------------------------------------------------------
// toggleFavorito
// ------------------------------------------------------------
// "Toggle" significa alternar: si el juego YA está en favoritos
// lo quita; si NO está, lo agrega.
// Después de modificar la lista llama a actualizarContador() y
// renderizarJuegos() para que la UI refleje el cambio al instante.
const toggleFavorito = (juego: IGame): void => {
  const favoritos = getFavoritos(); // Obtenemos la lista actual

  // Comprobamos si el juego ya existe en la lista de favoritos
  const existe = favoritos.some((g) => g.id === juego.id);

  if (existe) {
    // Si existe → lo quitamos filtrando todos EXCEPTO ese juego
    guardarFavoritos(favoritos.filter((g) => g.id !== juego.id));
  } else {
    // Si no existe → lo agregamos al final con spread operator (...)
    // El spread "desparrama" los elementos del array existente y
    // agrega el juego nuevo al final: [...favoritos, juego]
    guardarFavoritos([...favoritos, juego]);
  }

  // Actualizamos la UI sin recargar la página
  actualizarContador();
  renderizarJuegos();
};

// ------------------------------------------------------------
// actualizarContador
// ------------------------------------------------------------
// Busca el elemento <span id="contador"> en el HTML y actualiza
// su texto con la cantidad actual de juegos en favoritos.
// El "as HTMLSpanElement" es un "type assertion": le decimos a
// TypeScript exactamente qué tipo de elemento es para acceder
// a sus propiedades sin errores.
const actualizarContador = (): void => {
  const contador = document.getElementById("contador") as HTMLSpanElement;
  // String() convierte el número a texto para asignarlo a textContent
  contador.textContent = String(getFavoritos().length);
};

// ------------------------------------------------------------
// renderizarJuegos
// ------------------------------------------------------------
// Es la función central de esta página. Cada vez que se llama:
//   1. Lee el texto del input de búsqueda
//   2. Filtra la lista de juegos por ese texto
//   3. Limpia el grid y reconstruye todas las cards desde cero
// Al reconstruir, los botones de favorito reflejan el estado actual.
const renderizarJuegos = (): void => {
  // Obtenemos el valor del input y lo pasamos a minúsculas para
  // comparar sin distinguir mayúsculas/minúsculas
  const busqueda = (
    document.getElementById("busqueda") as HTMLInputElement
  ).value.toLowerCase();

  // Referencia al contenedor donde se insertan las cards
  const grid = document.getElementById("grid") as HTMLDivElement;

  // Filtramos los juegos: solo los que incluyan el texto buscado en su título
  // String.includes() devuelve true si la subcadena está dentro del string
  const filtrados = GAMES.filter((juego) =>
    juego.titulo.toLowerCase().includes(busqueda),
  );

  // Limpiamos el contenido anterior del grid antes de repintar
  grid.innerHTML = "";

  // Si no hay resultados mostramos un mensaje y cortamos la ejecución
  if (filtrados.length === 0) {
    grid.innerHTML = "<p>No se encontraron juegos.</p>";
    return; // "return" sin valor en una función void corta la ejecución acá
  }

  // Recorremos cada juego filtrado y creamos su card en el DOM
  filtrados.forEach((juego) => {
    // Creamos un nuevo elemento <div> para la card
    const card = document.createElement("div");
    card.className = "card"; // Le asignamos la clase CSS

    // innerHTML nos permite escribir HTML dentro del div usando template literals.
    // Los template literals (backticks `) permiten incrustar variables con ${}.
    // Nota: "activo" se aplica al botón si el juego ya está en favoritos.
    card.innerHTML = `
      <img src="${juego.imagen}" alt="${juego.titulo}" />
      <div class="card-info">
        <h3>${juego.titulo}</h3>
        <p>${juego.descripcion}</p>
        <span>${juego.plataforma} — ${juego.anio}</span>
        <button class="btn-fav ${esFavorito(juego.id) ? "activo" : ""}" data-id="${juego.id}">
          ${esFavorito(juego.id) ? "❤️ En favoritos" : "🤍 Agregar a favoritos"}
        </button>
      </div>
    `;

    // Buscamos el botón dentro de la card recién creada y le
    // adjuntamos un listener para el evento "click".
    // El "!" (non-null assertion) le dice a TypeScript que estamos
    // seguros de que el elemento existe (no es null).
    card.querySelector(".btn-fav")!.addEventListener("click", () => {
      toggleFavorito(juego); // Llamamos al toggle con el juego correspondiente
    });

    // Agregamos la card al grid para que sea visible en la página
    grid.appendChild(card);
  });
};

// ------------------------------------------------------------
// INICIALIZACIÓN
// ------------------------------------------------------------
// Escuchamos el evento "input" del buscador: se dispara con cada
// tecla que el usuario escribe. Cada vez re-renderizamos la lista.
document
  .getElementById("busqueda")!
  .addEventListener("input", renderizarJuegos);

// Al cargar la página mostramos el contador y el catálogo completo
actualizarContador();
renderizarJuegos();

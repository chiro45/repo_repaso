// ============================================================
// PÁGINA DE FAVORITOS — src/pages/store/favorites/favorites.ts
// ============================================================
// Este archivo maneja la lógica de la pantalla de favoritos:
//   • Leer los juegos guardados en localStorage
//   • Mostrarlos como tarjetas (cards)
//   • Permitir quitar un juego de favoritos con un botón
//   • Si no hay favoritos, mostrar un mensaje informativo
// ============================================================

// Importamos solo las funciones que necesitamos del módulo de utils.
// getFavoritos → para leer la lista guardada
// quitarFavorito → para eliminar un juego por su id
import { getFavoritos, quitarFavorito } from "../../../utils/localStorage";

// ------------------------------------------------------------
// renderizarFavoritos
// ------------------------------------------------------------
// Lee los favoritos actuales y construye una card por cada uno.
// Se llama al cargar la página y también después de quitar un
// favorito, para que la lista se actualice sin recargar.
const renderizarFavoritos = (): void => {
  // Referencia al contenedor principal donde se insertan las cards
  const grid = document.getElementById("grid") as HTMLDivElement;

  // Obtenemos la lista de favoritos del localStorage
  const favoritos = getFavoritos();

  // Limpiamos el contenido anterior antes de volver a pintar
  grid.innerHTML = "";

  // Si la lista está vacía mostramos un mensaje y salimos
  if (favoritos.length === 0) {
    grid.innerHTML = "<p>No tenés juegos en favoritos.</p>";
    return;
  }

  // Recorremos cada juego favorito y creamos su card en el DOM
  favoritos.forEach((juego) => {
    // Creamos un <div> para la card y le asignamos la clase CSS
    const card = document.createElement("div");
    card.className = "card";

    // Rellenamos el HTML interno de la card con los datos del juego.
    // El botón siempre tiene la clase "activo" porque en esta página
    // todos los juegos mostrados son favoritos.
    card.innerHTML = `
      <img src="${juego.imagen}" alt="${juego.titulo}" />
      <div class="card-info">
        <h3>${juego.titulo}</h3>
        <p>${juego.descripcion}</p>
        <span>${juego.plataforma}- ${juego.anio}</span>
        <button class="btn-fav activo">
            Quitar de favoritos 
        </button>
      </div>
    `;

    // Al hacer click en el botón:
    //   1. Quitamos el juego del localStorage por su id
    //   2. Volvemos a renderizar para que desaparezca de la lista
    card.querySelector(".btn-fav")!.addEventListener("click", () => {
      quitarFavorito(juego.id);    // Elimina el juego del storage
      renderizarFavoritos();       // Re-pinta la lista actualizada
    });

    // Insertamos la card en el grid
    grid.appendChild(card);
  });
};

// ------------------------------------------------------------
// INICIALIZACIÓN
// ------------------------------------------------------------
// Llamamos a renderizarFavoritos cuando se carga la página.
// No hace falta esperar eventos del usuario para el primer render.
renderizarFavoritos();

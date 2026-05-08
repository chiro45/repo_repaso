import type { IGame } from "../../../types/game";
import { getFavoritos } from "../../../utils/localStorage";

const renderizarJuegos = () => {
  const grid = document.getElementById("grid");
  const favoritos = getFavoritos() as IGame[]

  favoritos.forEach((juego) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
    <img src="${juego.imagen}" alt="${juego.titulo}"/>
    <div class="card-info">
        <h3>${juego.titulo}</h3>
        <p>${juego.descripcion}</p>
        <span>${juego.plataforma}- ${juego.anio}</span>
        <button class="btn-fav activo">
            Quitar de favoritos 
        </button>
    </div>
    `;

    card.querySelector(".btn-fav")?.addEventListener("click", () => {
     // toggleFavorito(juego);
    });

    grid?.appendChild(card);
  });
};

renderizarJuegos();
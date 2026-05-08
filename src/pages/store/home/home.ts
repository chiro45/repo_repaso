import { GAMES } from "../../../data/data";
import type { IGame } from "../../../types/game";

const toggleFavorito = (juego: IGame) => {
  //agregar al local storage y por ende a favoritos a nuestro juego
  const favoritos = localStorage.getItem("JUEGOS");

  const parse: IGame[] = JSON.parse(favoritos!) || [];
  const existe = parse.some((game) => game.id === juego.id); //si existe da true si no da false
  if (!existe) {
    localStorage.setItem("JUEGOS", JSON.stringify([...parse,juego]));
  } else {
    const filter = parse.filter((el) => el.id !== juego.id);
    localStorage.setItem("JUEGOS", JSON.stringify(filter));
  }
};

const renderizarJuegos = () => {
  const grid = document.getElementById("grid");

  const juegos = GAMES;

  juegos.forEach((juego) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
    <img src="${juego.imagen}" alt="${juego.titulo}"/>
    <div class="card-info">
        <h3>${juego.titulo}</h3>
        <p>${juego.descripcion}</p>
        <span>${juego.plataforma}- ${juego.anio}</span>
        <button class="btn-fav">
            Agregar a favoritos 
        </button>
    </div>
    `;

    card.querySelector(".btn-fav")?.addEventListener("click", () => {
      toggleFavorito(juego);
    });

    grid?.appendChild(card);
  });
};

renderizarJuegos();

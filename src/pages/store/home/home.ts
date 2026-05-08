import { GAMES } from "../../../data/data";
import type { IGame } from "../../../types/game";

import {
  getFavoritos,
  guardarFavorito,
  quitarFavorito,
} from "../../../utils/localStorage";

const actualizarContador = () => {
  const contador = document.getElementById("contador");
  const cantidad = getFavoritos() as IGame[];

  if (cantidad) contador!.textContent = `${cantidad.length}`;
};

const toggleFavorito = (juego: IGame) => {
  //agregar al local storage y por ende a favoritos a nuestro juego
  const favoritos = getFavoritos() as IGame[];

  const existe = favoritos.some((game) => game.id === juego.id); //si existe da true si no da false

  if (!existe) {
    guardarFavorito([...favoritos, juego]);
  } else {
    quitarFavorito(juego.id);
  }
  actualizarContador();
  renderizarJuegos();
};

const esFavorito = (id: number) => {
  const favoritos = getFavoritos() as IGame[];
  const existe = favoritos.some((game) => game.id === id); //si existe da true si no da false

  if (existe) {
    return true;
  } else {
    return false;
  }
};

const renderizarJuegos = (busqueda: string = "") => {
  const juegos = GAMES.filter((juego) => juego.titulo.includes(busqueda));

  const grid = document.getElementById("grid") as HTMLDivElement;

  grid.innerHTML = "";

  juegos.forEach((juego) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
    <img src="${juego.imagen}" alt="${juego.titulo}"/>
    <div class="card-info">
        <h3>${juego.titulo}</h3>
        <p>${juego.descripcion}</p>
        <span>${juego.plataforma}- ${juego.anio}</span>
        <button class="btn-fav ${esFavorito(juego.id) ? "activo" : ""}">
  ${esFavorito(juego.id) ? "Quitar de favoritos" : "Agregar a favoritos "} 
        </button>
    </div>
    `;

    card.querySelector(".btn-fav")?.addEventListener("click", () => {
      toggleFavorito(juego);
    });

    grid?.appendChild(card);
  });
};

const input = document.getElementById("busqueda") as HTMLInputElement;
input?.addEventListener("input", (e: InputEvent) => {
  const busqueda = e.target.value.toLowerCase();
  renderizarJuegos(busqueda);
});

renderizarJuegos();
actualizarContador();

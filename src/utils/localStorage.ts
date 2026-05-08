import type { IGame } from "../types/game";

const STORAGE_KEY = "JUEGOS";

export const getFavoritos = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  } else {
    return [];
  }
};

export const guardarFavorito = (favoritos: IGame[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos));
};

export const quitarFavorito = (id: number) => {
  const favoritos = getFavoritos() as IGame[];

  let result = favoritos.filter((game) => game.id !== id);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
};

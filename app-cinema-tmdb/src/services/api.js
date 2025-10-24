// TOKEN API
// eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ODg5YWQxMzhjYjdlYjU4OGUzOTk2ZTYxYjNjMTBkMCIsIm5iZiI6MTc2MDc1MDEwMi4wMTUsInN1YiI6IjY4ZjJlYTE2YmI5MDBlZmQ0Mjc4ZGQ4YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.j9rUbO9ButGGghKoJGqZ8sTz7Ut51qxvqKoXI0TiX60
// KEY API
// 5889ad138cb7eb588e3996e61b3c10d0

import axios from "axios";
import { TMDB_API_KEY } from "@env";

console.log(TMDB_API_KEY);

// 🔧 Configuração base da API do TMDB
const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: TMDB_API_KEY,
    language: "pt-BR",
  },
});

export default api;

// 🔎 Buscar filmes por nome
export const buscarFilmes = async (query) => {
  try {
    const response = await api.get("/search/movie", {
      params: { query },
    });
    return response.data.results;
  } catch (error) {
    console.error("Erro ao buscar filmes:", error);
    throw error;
  }
};

// 🎬 Obter detalhes de um filme pelo ID
export const detalhesFilme = async (id) => {
  try {
    const response = await api.get(`/movie/${id}`);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar detalhes do filme:", error);
    throw error;
  }
};

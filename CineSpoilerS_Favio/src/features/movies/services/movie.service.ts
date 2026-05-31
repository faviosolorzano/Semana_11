import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3/movie/popular";

export const getPopularMovies = async (page = 1) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        api_key: API_KEY,
        page: page,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error al obtener películas:", error);
    throw error;
  }
};
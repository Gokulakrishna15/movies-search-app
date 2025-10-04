import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query, page = 1, type = '') => {
  const params = {
    s: query,
    page,
    type,
    apikey: API_KEY,
  };
  return axios.get(BASE_URL, { params });
};

export const getMovieDetails = async (id) => {
  return axios.get(BASE_URL, {
    params: { i: id, apikey: API_KEY },
  });
};
import api from "./api";

export const getFavourites = async () => {
  const response = await api.get("/favorites");
  return response.data.songs ?? [];
};

export const addFavourite = async (songId) => {
  const response = await api.post(`/songs/${songId}/favorite`);
  return response.data;
};

export const removeFavourite = async (songId) => {
  const response = await api.delete(`/songs/${songId}/favorite`);
  return response.data;
};

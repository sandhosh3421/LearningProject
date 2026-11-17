
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchSongs = createAsyncThunk(
  "songs/fetchSongs",
  async () => {
    const response = await api.get("/songs");
    return response.data.songs;
  }
);

const songsSlice = createSlice({
  name: "songs",
  initialState: {
    songs: [],
    loading: false,
    error: null,
  },
  reducers: {
    setSongFavourite: (state, action) => {
      const { id, is_favorite } = action.payload;

      state.songs = state.songs.map((song) =>
        song.id === id ? { ...song, is_favorite } : song
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.songs = action.payload;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSongFavourite } = songsSlice.actions;
export default songsSlice.reducer;

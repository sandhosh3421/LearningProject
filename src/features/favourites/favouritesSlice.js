
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchFavourites = createAsyncThunk(
  "favourites/fetchFavourites",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/favorites");
      return response.data.songs;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || error.message
      );
    }
  }
);

export const addFavourite = createAsyncThunk(
  "favourites/addFavourite",
  async (songId, { rejectWithValue }) => {
    try {
      await api.post(`/songs/${songId}/favorite`);
      return songId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || error.message
      );
    }
  }
);

export const removeFavourite = createAsyncThunk(
  "favourites/removeFavourite",
  async (songId, { rejectWithValue }) => {
    try {
      await api.delete(`/songs/${songId}/favorite`);
      return songId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || error.message
      );
    }
  }
);

const initialState = {
    favourites: [],
    loading: false,
    error: null
}

const favouritesSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchFavourites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchFavourites.fulfilled, (state, action) => {
        state.loading = false;
        state.favourites = action.payload;
      })

      .addCase(fetchFavourites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addFavourite.pending, (state) => {
        state.error = null;
      })

      .addCase(addFavourite.fulfilled, (state, action) => {
        const songId = action.payload;

        const alreadyExists = state.favourites.some(
          (song) => song.id === songId
        );

        if (!alreadyExists) {
          state.favourites.push({ id: songId });
        }
      })

      .addCase(addFavourite.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(removeFavourite.fulfilled, (state, action) => {
        state.favourites = state.favourites.filter(
          (song) => song.id !== action.payload
        );
      })

      .addCase(removeFavourite.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default favouritesSlice.reducer;

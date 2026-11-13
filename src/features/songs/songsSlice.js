import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchSongs = createAsyncThunk(
    "songs/fetchSongs",
    async () => {
        const response = await api.get("/songs")
        return response.data.songs
    }
)

const initialState = {
      songs: [],
      loading: false,
      error: null,
}

export const songsSlice = createSlice({
    name : "songs",
    initialState,
    reducers: {},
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
            })
    },
})

export default songsSlice.reducer;   
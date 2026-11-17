
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";
import { setSongFavourite } from "../songs/songsSlice";

// Normalize the API response
const extractFavourites = (data) => {
    if (Array.isArray(data)) return data;

    if (Array.isArray(data?.favorites)) return data.favorites;
    if (Array.isArray(data?.songs)) return data.songs;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.data?.favorites)) return data.data.favorites;
    if (Array.isArray(data?.data?.songs)) return data.data.songs;

    return [];
};

// Fetch all favourite songs
export const fetchFavourites = createAsyncThunk(
    "favourites/fetchFavourites",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/favorites");

            console.log("Favorites API response:", response.data);

            return extractFavourites(response.data);
        } catch (error) {
            console.error(
                "Fetch favourites failed:",
                error.response?.data || error
            );

            return rejectWithValue(
                error.response?.data?.error ||
                "Failed to fetch favourites"
            );
        }
    }
);

// Add or remove a favourite
export const toggleFavourite = createAsyncThunk(
    "favourites/toggleFavourite",
    async (
        { song, currentlyFavourite },
        { dispatch, rejectWithValue }
    ) => {
        const id = song.id;
        const nextValue = !currentlyFavourite;

        // Update songs list immediately
        dispatch(
            setSongFavourite({
                id,
                is_favorite: nextValue
            })
        );

        try {
            if (nextValue) {
                await api.post(`/songs/${id}/favorite`);
            } else {
                await api.delete(`/songs/${id}/favorite`);
            }

            return {
                song: {
                    ...song,
                    is_favorite: nextValue
                },
                id,
                isFavourite: nextValue
            };
        } catch (error) {
            // Restore previous state
            dispatch(
                setSongFavourite({
                    id,
                    is_favorite: currentlyFavourite
                })
            );

            return rejectWithValue({
                id,
                previousFavourite: currentlyFavourite,
                message:
                    error.response?.data?.error ||
                    "Failed to update favourite"
            });
        }
    }
);

const favouritesSlice = createSlice({
    name: "favourites",

    initialState: {
        favourites: [],
        loading: false,
        error: null
    },

    reducers: {
        clearFavourites: (state) => {
            state.favourites = [];
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder

            // Fetch favourites
            .addCase(fetchFavourites.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchFavourites.fulfilled, (state, action) => {
                state.loading = false;

                state.favourites = action.payload.map((song) => ({
                    ...song,
                    is_favorite: true
                }));
            })

            .addCase(fetchFavourites.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            })

            // Optimistic update
            .addCase(toggleFavourite.pending, (state, action) => {
                const { song, currentlyFavourite } = action.meta.arg;
                const id = song.id;

                if (!currentlyFavourite) {
                    const exists = state.favourites.some(
                        (item) => String(item.id) === String(id)
                    );

                    if (!exists) {
                        state.favourites.unshift({
                            ...song,
                            is_favorite: true
                        });
                    }
                } else {
                    state.favourites = state.favourites.filter(
                        (item) => String(item.id) !== String(id)
                    );
                }
            })

            // API success
            .addCase(toggleFavourite.fulfilled, (state, action) => {
                const { song, id, isFavourite } = action.payload;

                if (isFavourite) {
                    const exists = state.favourites.some(
                        (item) => String(item.id) === String(id)
                    );

                    if (!exists) {
                        state.favourites.unshift(song);
                    }
                } else {
                    state.favourites = state.favourites.filter(
                        (item) => String(item.id) !== String(id)
                    );
                }
            })

            // API failure: rollback
            .addCase(toggleFavourite.rejected, (state, action) => {
                const { id, previousFavourite } = action.payload || {};

                if (id === undefined) return;

                if (previousFavourite) {
                    const originalSong = action.meta.arg.song;

                    const exists = state.favourites.some(
                        (item) => String(item.id) === String(id)
                    );

                    if (!exists) {
                        state.favourites.unshift({
                            ...originalSong,
                            is_favorite: true
                        });
                    }
                } else {
                    state.favourites = state.favourites.filter(
                        (item) => String(item.id) !== String(id)
                    );
                }

                state.error =
                    action.payload?.message ||
                    action.error.message ||
                    "Failed to update favourite";
            });
    }
});

export const { clearFavourites } = favouritesSlice.actions;

export default favouritesSlice.reducer;

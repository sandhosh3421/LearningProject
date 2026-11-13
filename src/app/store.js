import { configureStore } from "@reduxjs/toolkit";
import songsReducer from "../features/songs/songsSlice";
import favouritesReducer from "../features/favourites/favouritesSlice";
import notificationsReducer from "../features/notifications/notificationsSlice";

export const store = configureStore({
    reducer: {
        songsInfo: songsReducer,
        favouriteInfo: favouritesReducer,
        notificationsInfo: notificationsReducer,
    },
})

export default store  
 
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./UserSlice";
import moviesReducer from "./MovieSlice"
import toggelReducer from "./TogglateSlice"
const store = configureStore({
  reducer: {
    user: userReducer,
    movies:moviesReducer,
    toggel:toggelReducer
  },
});

export default store;

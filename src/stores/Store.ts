import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slices/counterSlice";
import randomReducer from "../slices/randomSlice";
import themReducer from "../slices/themeSlice";
import viewModeReducer from "../slices/viewModeSlice";
import menubReducer from "../slices/menuSlice";
import languageReducer from "../slices/languageSlice";
import usersReducer from "../slices/usersSlice";

export const Store = configureStore({
  reducer: {
    counter: counterReducer,
    random: randomReducer,
    theme: themReducer,
    viewMode: viewModeReducer,
    menu: menubReducer,
    language: languageReducer,
    users: usersReducer,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;

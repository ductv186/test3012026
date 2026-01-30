// Redux Imports
import { combineReducers } from "redux";

// Third-party Imports
import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

// Slice Imports
import authReducer from "./slices/auth";

export const key = "alloy-select-admin:v-0.0.1";

const rootReducer = combineReducers({
  authReducer,
});

const persistedReducer = persistReducer(
  {
    key,
    storage,
    whitelist: ["authReducer"],
  },
  rootReducer,
);

export const setupStore = () => {
  return configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ serializableCheck: false }),
  });
};

export const store = setupStore();

export const persister = persistStore(store);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

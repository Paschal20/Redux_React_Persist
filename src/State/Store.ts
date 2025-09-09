import { combineReducers, configureStore } from "@reduxjs/toolkit";
import CounterReducer from "./Counter/CounterSlice";
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";
import { persistStore } from "redux-persist";
import ColorSlice from "../State/Color/Color";
import NameSlice from "../State/Name/Name";
import BooleanSlice from "./Boolean/Boolean.ts";


const rootReducer = combineReducers({
  counter: CounterReducer,
  Color: ColorSlice,
  NameSlice: NameSlice,
  Boolean: BooleanSlice,
});



const persistConfig = {
  key: "Root",
  storage,
  whitelist: ["counter", "Color", "NameSlice", "Boolean"],
};



const persistedReducer = persistReducer(persistConfig, rootReducer);


export const Store = configureStore({
  reducer: persistedReducer,
});

export const persistor = persistStore(Store);
export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;

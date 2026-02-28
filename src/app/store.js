import { configureStore } from "@reduxjs/toolkit";
import { createLogger } from "redux-logger"; // 'logger' ki jagah 'createLogger' use karein
import authreducer from "../redux/slices/auth.slice"

const logger = createLogger(); // Logger function initialize karein

const store = configureStore({
  reducer: {
     auth:authreducer// Abhi empty hai, slices banane ke baad yahan add karenge
  },
  middleware: (getDefaultMiddleware) => 
    process.env.NODE_ENV !== "production" 
      ? getDefaultMiddleware().concat(logger)
      : getDefaultMiddleware(),
});

export default store;
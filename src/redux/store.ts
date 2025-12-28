import { configureStore } from "@reduxjs/toolkit";
import notificationReducer from "./Slices/NotificationSlice";

export const store = configureStore({
  reducer: {
    notification: notificationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
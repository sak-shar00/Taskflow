// src/app/store.ts
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/redux/features/authSlice";
import tasksReducer from "@/redux/features/tasksSlice";
import usersReducer from "@/redux/features/usersSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer,
    users: usersReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
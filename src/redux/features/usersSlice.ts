import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "superadmin" | "manager" | "developer";
}

interface UsersState {
  users: User[];
}

const initialState: UsersState = {
  users: [
    { id: "1", name: "Sakshi", email: "sakshi@example.com", role: "superadmin" },
    { id: "2", name: "Ritik", email: "ritik@example.com", role: "manager" },
    { id: "3", name: "Dev1", email: "dev1@example.com", role: "developer" },
  ],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
    },
    updateUser: (state, action: PayloadAction<User>) => {
      const index = state.users.findIndex(u => u.id === action.payload.id);
      if (index !== -1) state.users[index] = action.payload;
    },
    deleteUser: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter(u => u.id !== action.payload);
    },
  },
});

export const { addUser, updateUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
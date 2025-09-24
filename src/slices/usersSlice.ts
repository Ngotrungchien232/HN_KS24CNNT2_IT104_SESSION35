import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface UserItem {
  id: string;
  userName: string;
  isFavorited: boolean;
  favoriteCount: number;
}

interface UsersState {
  items: UserItem[];
}

const initialState: UsersState = {
  items: [
    {
      id: "u1",
      userName: "Nguyễn Văn A",
      isFavorited: false,
      favoriteCount: 0,
    },
    {
      id: "u2",
      userName: "Nguyễn Văn B",
      isFavorited: false,
      favoriteCount: 0,
    },
    {
      id: "u3",
      userName: "Nguyễn Văn C",
      isFavorited: false,
      favoriteCount: 0,
    },
    {
      id: "u4",
      userName: "Nguyễn Văn D",
      isFavorited: false,
      favoriteCount: 0,
    },
  ],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const userId = action.payload;
      const user = state.items.find((u) => u.id === userId);
      if (!user) return;
      if (user.isFavorited) {
        user.isFavorited = false;
        user.favoriteCount = Math.max(0, user.favoriteCount - 1);
      } else {
        user.isFavorited = true;
        user.favoriteCount += 1;
      }
    },
    resetAllFavorites: (state) => {
      state.items.forEach((u) => {
        u.isFavorited = false;
        u.favoriteCount = 0;
      });
    },
  },
});

export const { toggleFavorite, resetAllFavorites } = usersSlice.actions;
export default usersSlice.reducer;

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/types/auth";

interface AuthSliceState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

const getStoredAuth = (): Partial<AuthSliceState> => {
  if (typeof window === "undefined") return {};
  try {
    const token = localStorage.getItem("auth_token");
    const userStr = localStorage.getItem("auth_user");
    if (token && userStr) {
      return { token, user: JSON.parse(userStr) as User, isAuthenticated: true };
    }
  } catch {
    // ignore
  }
  return {};
};

const stored = getStoredAuth();

const initialState: AuthSliceState = {
  user: stored.user ?? null,
  token: stored.token ?? null,
  isAuthenticated: stored.isAuthenticated ?? false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;

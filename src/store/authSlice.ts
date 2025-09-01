import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AuthState = { token: string | null; isLoading: boolean };

const initialState: AuthState = { token: null, isLoading: true };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
      state.isLoading = false;
    },
    startLoading(state) {
      state.isLoading = true;
    }
  }
});

export const { setToken, startLoading } = authSlice.actions;
export default authSlice.reducer;

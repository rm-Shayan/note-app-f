import { createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser, forgotPassword } from "../thunks/auth.thunk";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    message: null,
    error: null
  },
  reducers: {
    clearAuthError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      // Login logic
      .addCase(loginUser.pending, (state) => { state.isLoading = true; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.data.user;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Something went wrong";
      })
      // Baki cases (register, forgotPassword) bhi isi tarah add honge...
  }
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
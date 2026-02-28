import { createAsyncThunk } from "@reduxjs/toolkit";
import * as authService from "../../services/auth.service";

export const registerUser = createAsyncThunk(
  "auth/register",
  async (data, { rejectWithValue }) => {
    try {
      return await authService.registerService(data);
    } catch (err) {
      return rejectWithValue(err.response?.data || "Register failed");
    }
  },
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue }) => {
    try {
      return await authService.loginService(data);
    } catch (err) {
      return rejectWithValue(err.response?.data || "Login failed");
    }
  },
);

export const verifyEmail = createAsyncThunk(
  "auth/verifyEmail",
  async ({ email, token }, { rejectWithValue }) => {
    try {
      return await authService.verifyEmailService(email, token);
    } catch (err) {
      return rejectWithValue(err.response?.data || "Verification failed");
    }
  },
);

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (email, { rejectWithValue }) => {
    try {
      return await authService.forgotPasswordService(email);
    } catch (err) {
      return rejectWithValue(err.response?.data || "OTP send failed");
    }
  },
);

export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async (data, { rejectWithValue }) => {

    try {
      console.log("d",data)
      return await authService.verifyOtpService(data);
    } catch (err) {
      return rejectWithValue(err.response?.data || "Invalid OTP");
    }
  },
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (data, { rejectWithValue }) => {
    try {
      return await authService.resetPasswordService(data);
    } catch (err) {
      return rejectWithValue(err.response?.data || "Reset failed");
    }
  },
);

import API from "../api/axios";

export const registerService = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

export const loginService = async (userData) => {
  const response = await API.post("/auth/login", userData);
  return response.data;
};

export const verifyEmailService = async (email, token) => {
  const response = await API.get(`/auth/verify-email/${email}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const forgotPasswordService = async (email) => {
  const response = await API.post("/auth/forgot-password", { email });
  return response.data;
};

export const verifyOtpService = async (data) => {
  const response = await API.post("/auth/verify-otp", data);
  return response.data;
};

export const resetPasswordService = async (data) => {
  const response = await API.post("/auth/reset-password", data);
  return response.data;
};

export const changePasswordService = async (data) => {
  const response = await API.post("/auth/change-password", data);
  return response.data;
};

export const logoutService = async () => {
  const response = await API.post("/auth/logout");
  return response.data;
};

import api from "./axios";

// LOGIN
export const loginUser = async (payload) => {
  const response = await api.post("/auth/login", payload);

  const token =
    response.data?.token ||
    response.data?.data?.token ||
    response.data?.accessToken;

  if (token) {
    localStorage.setItem("token", token);
  }

  return response.data;
};

// Alternative login method - returns full Axios response
export const login = async (payload) => {
  const response = await api.post("/auth/login", payload);

  const token =
    response.data?.token ||
    response.data?.data?.token ||
    response.data?.accessToken;

  if (token) {
    localStorage.setItem("token", token);
  }

  return response;
};

// LOGOUT
export const logout = () => api.post("/auth/logout");

// Logout and remove stored token
export const logoutUser = async () => {
  try {
    await api.post("/auth/logout");
  } finally {
    localStorage.removeItem("token");
  }
};

// GET CURRENT USER
export const getme = () => api.get("/auth/me");

// Support both naming conventions
export const getMe = getme;

// REGISTER - SIGNUP
export const registerUser = async (payload) => {
  const response = await api.post("/auth/signup", payload);

  const token =
    response.data?.token ||
    response.data?.data?.token ||
    response.data?.accessToken;

  if (token) {
    localStorage.setItem("token", token);
  }

  return response.data;
};

// REGISTER - SEND OTP
export const register = async (payload) => {
  const response = await api.post(
    "/auth/register/send-otp",
    payload
  );

  return response.data;
};

// RESET PASSWORD - VERIFY OTP
export const resetPassword = async (payload) => {
  const response = await api.post(
    "/auth/forgot-password/verify-otp",
    payload
  );

  return response.data;
};


// FORGOT PASSWORD - SEND OTP
export const forgotPassword = async (payload) => {
  const response = await api.post(
    "/auth/forgot-password/send-otp",
    payload
  );

  return response.data;
};
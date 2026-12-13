import api from "./axios";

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

export const logoutUser = async () => {
  try {
    await api.post("/auth/logout");
  } finally {
    localStorage.removeItem("token");
  }
};
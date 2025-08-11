import axios from "axios";

const API_URL = process.env.REACT_APP_API_BASE_URL;
const TOKEN_KEY = process.env.REACT_APP_TOKEN_KEY;

export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/auth/login`, {
    email,
    password,
  });
  // Ambil token dari response
  let token = response.data?.data?.token;

  // Trim untuk menghilangkan spasi di awal/akhir
  if (token) {
    token = token.trim();
  }

  if (!token || token.split(".").length !== 3) {
    throw new Error("Invalid JWT format");
  }

  localStorage.setItem(TOKEN_KEY, token);
  return token;
};

export const register = async (name, email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, {
      name,
      email,
      password,
    });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || "Registration failed",
    };
  }
};

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
};

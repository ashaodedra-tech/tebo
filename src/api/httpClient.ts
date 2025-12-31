import axios from "axios";

// Get base URL from environment variable
const getBaseURL = () => {
  const baseURL = import.meta.env.VITE_API_BASE_URL;
  if (!baseURL) {
    console.warn("VITE_API_BASE_URL is not set in environment variables");
    return "";
  }
  // Ensure baseURL doesn't end with a slash
  return baseURL.endsWith("/") ? baseURL.slice(0, -1) : baseURL;
};

export const httpClient = axios.create({
  baseURL: getBaseURL(),
  timeout: 15000,
});

// Request interceptor
httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor
httpClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    return Promise.reject(
      error?.response?.data || {
        success: false,
        message: "Something went wrong",
      }
    );
  }
);


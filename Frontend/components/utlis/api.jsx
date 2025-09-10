import axios from "axios";
import APIROUTES from "../config/apiRoute";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

const getToken = () => JSON.parse(localStorage.getItem("token")) || null;
const setToken = (token) =>
  localStorage.setItem("token", JSON.stringify(token));
const getRefreshToken = () =>
  JSON.parse(localStorage.getItem("refresh_token")) || null;

const authApi = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

authApi.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const refreshToken = async () => {
  try {
    const response = await api.post(APIROUTES.REFRESH_TOKEN, {
      refreshToken: getRefreshToken(),
    });
    const { accessToken } = response;
    setToken(accessToken);
    return accessToken;
  } catch (error) {
    console.error("Token refresh failed:", error);
    throw error;
  }
};

authApi.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    const { config, response } = error;
    const originalRequest = config;

    if (response && response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Mark this request as having been retried
      try {
        const newToken = await refreshToken();
        axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`; // Update the token in the original request
        return authApi(originalRequest); // Retry the original request with the new token
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const { config, response } = error;
    const originalRequest = config;

    if (response && response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Mark this request as having been retried
      try {
        const newToken = await refreshToken();
        axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`; // Update the token in the original request
        return authApi(originalRequest); // Retry the original request with the new token
      } catch (refreshError) {
        console.error("Token refresh error:", refreshError);
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export const postRequest = async (endpoint, body) => {
  try {
    const response = await api.post(endpoint, body);
    return response;
  } catch (error) {
    throw error;
  }
};

export const putRequest = async (endpoint, body, isAuth = false) => {
  try {
    const client = isAuth ? authApi : api;
    const response = await client.put(endpoint, body);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getRequest = async (endpoint, isAuth = false) => {
  try {
    const client = isAuth ? authApi : api;
    const response = await client.get(endpoint);
    return response;
  } catch (error) {
    throw error;
  }
};

export const postRequestWithoutBody = async (endpoint, isAuth = false) => {
  try {
    const client = isAuth ? authApi : api;
    const response = await client.post(endpoint);
    return response;
  } catch (error) {
    throw error;
  }
};

export default api;
